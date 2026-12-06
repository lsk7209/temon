const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const root = resolve(__dirname, "..");
const read = (file) => readFileSync(resolve(root, file), "utf8");
const intro = read("app/tests/music-taste/page.tsx");
const quiz = read("app/tests/music-taste/test/page.tsx");
const result = read("app/results/music-taste/page.tsx");
assert.equal([...quiz.matchAll(/\bid:\s*\d+\s*,/g)].length, 12);
assert.match(intro, /canonical:\s*"\/tests\/music-taste"/);
assert.match(intro, /href="\/tests\/music-taste\/test"/);
assert.doesNotMatch(intro, /정확한 분석|정확하게 분석|문항으로 진단/);
assert.match(intro, /FAQSection faqs=\{faqs\}/);
assert.match(intro, /duration:\s*"PT3M"/);
for (const [code, name] of [["INFP", "감정선 뮤지션"], ["INTJ", "플레이리스트 설계자"]]) {
  assert.ok(intro.includes(name + "(" + code + ")"));
  assert.match(result, new RegExp(code + "\\s*:\\s*\\{[\\s\\S]*?name:\\s*\"" + name + "\""));
}
console.log("PASS music-taste landing-copy contract");
