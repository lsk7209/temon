export interface ListingItem {
  href: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
}

export function uniqueListingItems<T extends ListingItem>(items: T[]): T[] {
  const byHref = new Map<string, T>();
  for (const item of items) {
    if (!byHref.has(item.href)) byHref.set(item.href, item);
  }
  return [...byHref.values()];
}

export function filterListingItems<T extends ListingItem>(items: T[], query: string, category: string): T[] {
  const keyword = query.trim().toLocaleLowerCase();
  return items.filter((item) =>
    (category === "전체" || item.category === category) &&
    (!keyword || [item.title, item.description, ...item.tags]
      .some((value) => value.toLocaleLowerCase().includes(keyword))),
  );
}

export function firstParam(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) || "";
}

export function normalizeQuery(value: string | string[] | undefined): string {
  return firstParam(value).trim().slice(0, 100);
}

// 같은 주제가 다른 이름으로 들어온 카테고리를 목록 탭에서 하나로 보여 준다.
// (DB 퀴즈의 "디지털2", 정적 퀴즈의 "요리 및 조리")
const CATEGORY_ALIASES: Record<string, string> = {
  "디지털2": "디지털",
  "요리 및 조리": "요리",
};

export function canonicalListingCategory(category: string | null | undefined): string | null {
  if (!category) return category ?? null;
  // DB 카테고리에 앞뒤 공백, 보이지 않는 문자, 다른 유니코드 조합이 섞이면
  // 같은 이름이 목록 탭에 두 번 나온다. 비교 전에 한 형태로 맞춘다.
  const key = category
    .normalize("NFC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!key) return null;
  return CATEGORY_ALIASES[key] ?? key;
}

export function normalizeCategory(value: string | string[] | undefined, categories: string[]): string {
  const candidate = canonicalListingCategory(firstParam(value)) || "";
  return categories.includes(candidate) ? candidate : "전체";
}

export function parseListingPage(value: string | string[] | undefined): number {
  const candidate = firstParam(value);
  if (!/^[1-9]\d*$/.test(candidate)) return 1;
  const page = Number(candidate);
  return Number.isSafeInteger(page) ? page : 1;
}

export function listingHref(query: string, category: string, page: number): string {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (category !== "전체") params.set("category", category);
  if (page > 1) params.set("page", String(page));
  return `/tests${params.size ? `?${params}` : ""}#tests-list`;
}
