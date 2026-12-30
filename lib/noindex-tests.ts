/**
 * 색인 제외 테스트 목록(noindex + sitemap 제외).
 *
 * 기준:
 * - `scripts/content-audit.js`의 최신 prose 본문 길이가 150자 미만인 테스트
 * - 중복/유사 클러스터 중 AdSense thin content 리스크가 큰 테스트
 *
 * 페이지 접근은 유지하고 검색엔진 색인과 sitemap 노출만 막는다.
 * 본문을 300자 이상으로 보강하면 이 목록에서 제거해 색인을 복구한다.
 */
export const NOINDEX_TEST_IDS = new Set<string>([
  // content-audit v2, 2026-06-01: prose <150
  // commute-style: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.
  "meal-frequency",
  "meal-pacing",
  "meal-order",
  "meal-balance",
  "meal-duration",
  // clean-style: 2026-12-24 문항을 설명하는 본문을 보강해 색인 복구.
  // pizza-topping: 2026-12-24 문항을 설명하는 본문을 보강해 색인 복구.
  // weekend-rest: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.
  "meal-planning",
  "meal-sharing",
  // morning-alarm: 2026-12-24 문항을 설명하는 본문을 보강해 색인 복구.
  // jachui: 2026-12-24 문항을 설명하는 본문을 보강해 색인 복구.
  // morning-energy: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.
  "chair-sitting",
  "meal-preparation",
  // salad-dressing: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.
  // evening-social: 2026-12-24 문항을 설명하는 본문을 보강해 색인 복구.
  "meal-serving",
  "meal-social",
  "morning-coffee",
  "food-scooping",
  "cooking-shared",
  "meal-solo",
  "cooking-solo",
  // food-dipping: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.
  // cooking-measurement: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.
  "meal-leftover",
  "food-layering",
  // restaurant-ambiance: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.
  // coffee-mbti: 2026-12-24 커피 문항을 설명하는 본문(약 500자)을 보강해 색인 복구.
  // grocery-shopping: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.
  // restaurant-service: 2026-12-30 문항을 설명하는 본문을 보강해 색인 복구.

  // 2026-12-23: DB에 남아 있는 테스트용 퀴즈. 제목이 "✨ 테스트용 퀴즈 2: …"로
  // 라이브에 공개·색인되고 sitemap에도 실려 있었다. 운영 DB에서 비공개 처리하면
  // 이 줄은 지워도 된다.
  "test-quiz-2-godsaeng-master-Tjjb",

  // 2026-07-09 fleet quality audit: sampled pages under 700 visible tokens.
  // Keep access/share routes alive, but remove from Google discovery until expanded.
  "alarm-habit",
  "bag-organizing",
  "bathroom-habit",
  "bed-making",
  "book-reading",

  // 2026-12-23: ALL_TESTS에 없어 sitemap에서 빠져 있던 정적 테스트 중, 같은 주제의
  // 테스트가 이미 목록에 있는 것. 중복 주제로 색인되지 않게 한다.
  "breakfast-style", // breakfast-preference와 같은 주제
  "spice-tolerance", // food-spiciness와 같은 주제
  "snack-time", // snack-preference·evening-snack과 겹침
  "taste-preference", // food-sweetness·sourness·saltiness·bitterness를 한데 묶은 판

  // cooking-shared는 next.config.mjs에서 cooking-share로 308 redirect 처리되지만
  // 별도 라우트 파일이 남아 있어 직접 접근/메타 생성 시에도 noindex를 유지한다.
]);

export function isNoindexTest(id: string): boolean {
  return NOINDEX_TEST_IDS.has(id);
}
