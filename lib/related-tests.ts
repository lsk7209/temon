import { ALL_TESTS, type Test } from "@/lib/tests-config";
import { isTestPublished } from "@/lib/visible-tests";

function scoreRelatedness(current: Test, candidate: Test) {
  let score = 0;

  if (current.category === candidate.category) {
    score += 4;
  }

  const sharedTags = candidate.tags.filter((tag) =>
    current.tags.includes(tag),
  ).length;
  score += sharedTags * 2;

  if (candidate.popular) {
    score += 1;
  }

  if (candidate.new) {
    score += 0.5;
  }

  return score;
}

// 제목에서 주제 단어만 남기기 위해 어느 퀴즈에나 붙는 말은 뺀다.
const GENERIC_TITLE_WORDS = new Set([
  "테스트", "스타일", "유형", "성향", "성격", "심리", "심리테스트", "취향", "선호도",
  "mbti", "나의", "당신의", "나는", "알아보기", "알아볼까요", "어떤", "방식", "습관", "vs",
]);

function topicWords(text: string): string[] {
  return text
    .toLocaleLowerCase()
    .split(/[^0-9a-z가-힣]+/)
    .map((word) => word.replace(/(은|는|이|가|을|를|의|로|으로)$/, ""))
    .filter((word) => word.length >= 2 && !GENERIC_TITLE_WORDS.has(word));
}

// 정적 목록에 없는 퀴즈(DB 퀴즈)는 제목과 카테고리로 가까운 정적 퀴즈를 고른다.
function scoreByTitle(context: RelatedContext, candidate: Test) {
  const words = topicWords(context.title);
  const haystack = [candidate.title, candidate.category, ...candidate.tags].join(" ").toLocaleLowerCase();
  let score = words.filter((word) => haystack.includes(word)).length * 3;
  if (context.category && context.category === candidate.category) score += 1;
  return score;
}

export interface RelatedContext {
  title: string;
  category?: string | null;
}

export function getRelatedTests(testId: string, limit = 3, context?: RelatedContext): Test[] {
  const now = new Date();
  const current = ALL_TESTS.find((test) => test.id === testId);
  // 드립 대기(publishAt 미래) 테스트는 related 추천에서 제외
  const candidates = ALL_TESTS.filter(
    (test) => test.id !== testId && isTestPublished(test, now),
  );

  if (!current) {
    if (context?.title) {
      const matched = candidates
        .map((candidate) => ({ candidate, score: scoreByTitle(context, candidate) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score || a.candidate.title.localeCompare(b.candidate.title))
        .map((entry) => entry.candidate);
      if (matched.length > 0) {
        const filler = candidates.filter((test) => !matched.includes(test));
        return [...matched, ...filler].slice(0, limit);
      }
    }
    return candidates.slice(0, limit);
  }

  return candidates
    .map((candidate) => ({
      candidate,
      score: scoreRelatedness(current, candidate),
    }))
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || a.candidate.title.localeCompare(b.candidate.title),
    )
    .slice(0, limit)
    .map((entry) => entry.candidate);
}
