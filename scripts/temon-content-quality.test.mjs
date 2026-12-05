import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { verifyQualityGate } from "./temon-content-quality.mjs";
const here = path.dirname(fileURLToPath(import.meta.url));

function fixture(t, existing = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "temon-content-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const sub of ["scripts", "data", "lib"]) fs.mkdirSync(path.join(dir, sub));
  for (const f of ["improve-content-daemon.mjs", "temon-content-quality.mjs"]) {
    fs.copyFileSync(path.join(here, f), path.join(dir, "scripts", f));
  }
  if (existing.published !== false) fs.writeFileSync(path.join(dir, "data/extended-content.json"), existing.published ?? "{}\n");
  fs.writeFileSync(path.join(dir, "lib/noindex-tests.ts"), 'export const ids = ["pet-mbti"];\n');
  const initial = fs.readFileSync(path.join(dir, "lib/noindex-tests.ts"));
  const run = (...args) => spawnSync(process.execPath, [path.join(dir, "scripts/improve-content-daemon.mjs"), ...args], {
    cwd: dir, encoding: "utf8", timeout: 10000, env: { ...process.env, GEMINI_API_KEY: "fixture-no-provider" },
  });
  return { dir, run, initial, draft: path.join(dir, "reports/content-drafts/pet-mbti.json") };
}

test("repeated prose and duplicate items are rejected", () => {
  const line = "이 테스트의 예시 문장입니다. ".repeat(20);
  const r = verifyQualityGate({ intro: line, whyItMatters: line, limitations: line,
    useCases: ["동일", "동일", "동일"], extraFaqs: [{ question: "예시?", answer: "동일" }, { question: "예시?", answer: "동일" }] });
  assert.equal(r.allPassed, false);
  assert.equal(r.checks.noRepeatedProse, false);
  assert.equal(r.checks.distinctFaqQuestions, false);
});
test("invalid data is rejected without throwing", () => {
  for (const x of [null, [], {}, { intro: "문장", useCases: 4 }, { extraFaqs: [null] }]) {
    assert.equal(verifyQualityGate(x).allPassed, false);
  }
});
test("a genuine stored editorial sample passes structural draft validation", () => {
  const data = JSON.parse(fs.readFileSync(path.join(here, "../data/extended-content.json"), "utf8"));
  const r = verifyQualityGate(data["breakup-style"]);
  assert.equal(r.allPassed, true, JSON.stringify(r.checks));
});
test("dry-run with a missing index never writes or enables external AI", (t) => {
  const f = fixture(t, { published: false });
  const r = f.run("--dry-run", "--allow-external-ai", "--target=pet-mbti");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /"status": "dry-run"/);
  assert.equal(fs.existsSync(path.join(f.dir, "data/extended-content.json")), false);
  assert.equal(fs.existsSync(path.join(f.dir, "reports")), false);
  assert.deepEqual(fs.readFileSync(path.join(f.dir, "lib/noindex-tests.ts")), f.initial);
});
test("normal invocation creates only a review draft and leaves public/indexing files unchanged", (t) => {
  const f = fixture(t, { published: '{"unrelated": {"published": true}}\n' });
  const before = fs.readFileSync(path.join(f.dir, "data/extended-content.json"));
  const r = f.run("--target=pet-mbti");
  assert.equal(r.status, 0, r.stderr);
  const draft = JSON.parse(fs.readFileSync(f.draft, "utf8"));
  assert.equal(draft.status, "needs_editor_review");
  assert.equal(draft.slug, "pet-mbti");
  assert.deepEqual(fs.readFileSync(path.join(f.dir, "data/extended-content.json")), before);
  assert.deepEqual(fs.readFileSync(path.join(f.dir, "lib/noindex-tests.ts")), f.initial);
  assert.deepEqual(fs.readdirSync(path.dirname(f.draft)), ["pet-mbti.json"]);
});
test("re-running cannot overwrite an existing pending editor draft", (t) => {
  const f = fixture(t);
  assert.equal(f.run("--target=pet-mbti").status, 0);
  fs.writeFileSync(f.draft, '{"status":"needs_editor_review","note":"editor working"}\n');
  const before = fs.readFileSync(f.draft);
  const r = f.run("--target=pet-mbti");
  assert.equal(r.status, 0);
  assert.match(r.stdout, /"status": "already_pending"/);
  assert.deepEqual(fs.readFileSync(f.draft), before);
});
test("an invalid published index stops the run without creating a draft", (t) => {
  const f = fixture(t, { published: "{broken" });
  const r = f.run("--target=pet-mbti");
  assert.notEqual(r.status, 0);
  assert.equal(fs.existsSync(f.draft), false);
  assert.deepEqual(fs.readFileSync(path.join(f.dir, "lib/noindex-tests.ts")), f.initial);
});
