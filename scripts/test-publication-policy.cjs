const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const now = new Date("2026-12-05T01:00:00.750Z");
const cutoff = Math.floor(now.getTime() / 1000);

// Execute the production SQL builder, replacing only the ORM's SQL tag so tests
// can assert the bound values without a live database or runtime credentials.
const policy = read("lib/db/public-tests.ts").replace(/^import .*;\n/gm, "").replace("export function", "function");
const tests = { status: Symbol("status"), publishedAt: Symbol("published_at") };
function sql(parts, ...values) {
  const params = [];
  const text = parts.reduce((out, part, i) => {
    if (i === 0) return part;
    const value = values[i - 1];
    if (typeof value === "symbol") return out + value.description + part;
    params.push(value);
    return out + "?" + part;
  }, "");
  return { text, params };
}
const publicWhere = Function("sql", "tests", policy + "\nreturn publicDbTestWhere;")(sql, tests);
const predicate = publicWhere(now);
assert.deepEqual(predicate, {
  text: "(status = ? AND (published_at IS NULL OR published_at <= ?))",
  params: ["published", cutoff],
});
assert.throws(() => publicWhere(new Date(NaN)), /Invalid publication clock/);

// When available, run exactly that predicate against local in-memory SQLite.
let SQLite;
try { SQLite = require("node:sqlite").DatabaseSync; } catch { /* Older Node versions still test the SQL contract above. */ }
if (SQLite) {
  const db = new SQLite(":memory:");
  db.exec("CREATE TABLE tests (slug TEXT, status TEXT, published_at INTEGER)");
  const insert = db.prepare("INSERT INTO tests VALUES (?, ?, ?)");
  for (const row of [
    ["draft", "draft", cutoff - 1], ["archived", "archived", null], ["future", "published", cutoff + 1],
    ["due", "published", cutoff], ["past", "published", cutoff - 1], ["legacy", "published", null],
  ]) insert.run(...row);
  assert.deepEqual(
    db.prepare("SELECT slug FROM tests WHERE " + predicate.text + " ORDER BY slug").all(...predicate.params).map((r) => r.slug),
    ["due", "legacy", "past"],
  );
  db.close();
}

const staticSource = read("lib/visible-tests.ts");
const published = /export function isTestPublished[^\n]*\n[\s\S]*?\n\}/.exec(staticSource)[0]
  .replace("export function", "function").replace("test: Test", "test").replace("now: Date", "now").replace("): boolean", ")");
const isPublished = Function(published + "\nreturn isTestPublished;")();
assert.equal(isPublished({ publishAt: null }, now), true);
assert.equal(isPublished({ publishAt: "bad-date" }, now), false);
assert.equal(isPublished({ publishAt: "" }, now), false);
assert.equal(isPublished({ publishAt: now.toISOString() }, now), true);
assert.equal(isPublished({ publishAt: "2026-12-06T00:00:00Z" }, now), false);

for (const name of [
  "app/tests/page.tsx", "app/tests/[testId]/page.tsx", "app/tests/[testId]/test/page.tsx",
  "app/api/tests/[testId]/submit/route.ts", "app/results/[testId]/[resultId]/page.tsx",
  "app/sitemap.xml/route.ts", "app/feed.xml/route.ts", "app/rss.xml/route.ts", "lib/ai-content-index.ts", "lib/test-seo-source.ts",
]) {
  const code = read(name);
  assert.match(code, /publicDbTestWhere\((?:now)?\)/, name);
  assert.doesNotMatch(code, /eq\(tests\.status,\s*["']published["']\)/, name);
}
for (const name of ["app/sitemap.xml/route.ts", "app/feed.xml/route.ts", "app/rss.xml/route.ts", "lib/ai-content-index.ts"]) {
  assert.match(read(name), /!isNoindexTest\(test\.slug\)/, name);
}
assert.match(read("app/tests/[testId]/page.tsx"), /isNoindexTest\(test\.slug\)[\s\S]*?googleBot: \{ index: false/);

const metadataSource = read("lib/quiz-seo-utils.ts").split("export function generateUniqueTestMetadata(config: {")[1].split("}): Metadata {")[1];
const trimSource = read("lib/quiz-seo-utils.ts").match(/export function trimAtBoundary\(text: string, max: number\): string \{([\s\S]*?)\n\}\n/)[1];
const trimAtBoundary = Function("text", "max", trimSource);
const buildMetadata = Function("inferTestIntent", "buildQuizTitle", "siteName", "trimAtBoundary",
  "return function(config) {" + metadataSource)(() => "성향", (s) => s, "테몬", trimAtBoundary);
const d = buildMetadata({ testName: "긴 테스트", testCategory: "성격", testDescription: "생각하는 방식",
  canonical: "/tests/example", keywords: "", questionCount: 25, avgMinutes: 8, resultTypeCount: 4 });
assert.match(d.openGraph.description, /25문항.*8분.*4가지/);
assert.doesNotMatch(d.openGraph.description, /12문항|16가지/);
assert.doesNotMatch(d.openGraph.description, /로 알아보는/);
const long = buildMetadata({ testName: "긴 테스트", testCategory: "성격",
  testDescription: "탕수육 부먹 찍먹 심리테스트는 탕수육, 부먹 상황에서 드러나는 취향과 메뉴 선택 기준을 살펴봅니다. 12문항 답변으로 선택 기준과 반응 패턴을 확인해요.",
  canonical: "/tests/example", keywords: "", questionCount: 12, avgMinutes: 3, resultTypeCount: 16 });
assert.ok(long.description.length <= 80, "meta description stays within 80 chars");
assert.match(long.description, /살펴봅니다\.$/, "meta description ends at a sentence boundary");
console.log("PASS publication policy: due/draft/archived/noindex, static date, metadata counts, SQLite=" + Boolean(SQLite));
