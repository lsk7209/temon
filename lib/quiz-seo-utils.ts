/**
 * Quiz Page SEO Utilities
 * Reusable functions for generating SEO metadata and structured data for quiz pages
 */

import { withTopic } from "@/lib/quiz-topic-copy";
import type { Metadata } from "next";
import {
  createQuizSchema,
  createBreadcrumbSchema,
  createFAQSchema,
} from "@/components/json-ld";
import { isNoindexTest } from "@/lib/noindex-tests";

const baseUrl = "https://temon.kr";
const siteName = "테몬";

function inferTestIntent(testName: string, category = "성격"): string {
  const source = `${testName} ${category}`;

  if (/좀비|생존|아포칼립스/.test(source)) return "생존";
  if (/소비|구매|쇼핑|예산|지출/.test(source)) return "소비성향";
  if (/크로노|수면|잠|아침형|저녁형|알람|기상/.test(source))
    return "크로노타입";
  if (/완벽|균형|밸런스/.test(source)) return "완벽주의";
  if (/MBTI|엠비티아이/i.test(source)) return "MBTI";
  if (/심리/.test(source)) return "심리";
  if (/취향|음식|커피|라면|음악|향수/.test(source)) return "취향";

  return category.replace(/\s*테스트\s*$/g, "").trim() || "성격";
}

function buildQuizTitle(testName: string, intent: string): string {
  return `${testName} | 무료 ${intent} 테스트 - ${siteName}`;
}

const noindexFollowRobots = {
  index: false,
  follow: true,
  googleBot: {
    index: false,
    follow: true,
  },
};

export interface QuizSEOConfig {
  quizId: string;
  title: string;
  shortDescription: string; // Naver-optimized (under 80 chars)
  fullDescription: string; // Full description for Google/AI
  keywords: string;
  canonical: string;
  questionCount?: number;
  duration?: string;
  image?: string;
  faqs?: Array<{ question: string; answer: string }>;
}

/**
 * Generate metadata for quiz pages
 */
export function generateQuizMetadata(config: QuizSEOConfig): Metadata {
  const fullUrl = `${baseUrl}${config.canonical}`;
  const ogImage =
    config.image ||
    `${baseUrl}/api/og?title=${encodeURIComponent(config.title)}&desc=${encodeURIComponent(config.shortDescription)}`;

  // lib/noindex-tests.ts 의 NOINDEX_TEST_IDS 에 포함된 테스트는 색인 제외
  const noindex = isNoindexTest(config.quizId);

  return {
    title: buildQuizTitle(config.title, inferTestIntent(config.title)),
    description: config.shortDescription, // Naver-optimized
    keywords: config.keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: config.canonical,
    },
    openGraph: {
      title: buildQuizTitle(config.title, inferTestIntent(config.title)),
      description: config.fullDescription, // Full description for OG
      type: "website",
      url: fullUrl,
      siteName,
      locale: "ko_KR",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: config.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: buildQuizTitle(config.title, inferTestIntent(config.title)),
      description: config.fullDescription,
      images: [ogImage],
    },
    robots: {
      index: !noindex,
      follow: true,
      googleBot: {
        index: !noindex,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

/**
 * Generate structured data schemas for quiz pages
 */
export function generateQuizSchemas(config: QuizSEOConfig): {
  quiz: Record<string, any>;
  breadcrumb: Record<string, any>;
  faq?: Record<string, any>;
} {
  const fullUrl = `${baseUrl}${config.canonical}`;

  const quizSchema = createQuizSchema({
    name: config.title,
    description: config.fullDescription,
    url: fullUrl,
    questionCount: config.questionCount,
    duration: config.duration || "PT3M",
    image: config.image || `${baseUrl}/og-tests/${config.quizId}.png`,
  });

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "홈", url: baseUrl },
    { name: "테스트 모음", url: `${baseUrl}/tests` },
    { name: config.title, url: fullUrl },
  ]);

  const schemas: {
    quiz: Record<string, any>;
    breadcrumb: Record<string, any>;
    faq?: Record<string, any>;
  } = {
    quiz: quizSchema,
    breadcrumb: breadcrumbSchema,
  };

  // Add FAQ schema if FAQs are provided
  if (config.faqs && config.faqs.length > 0) {
    schemas.faq = createFAQSchema(config.faqs);
  }

  return schemas;
}

/**
 * Default FAQ items for quiz pages
 */
export function getDefaultQuizFAQs(
  quizTitle: string,
): Array<{ question: string; answer: string }> {
  return [
    {
      question: `${withTopic(quizTitle)} 어떻게 진행되나요?`,
      answer: `12개의 간단한 질문에 답변하시면 됩니다. 각 질문은 일상적인 선택 상황을 제시하며, 솔직하게 답변하시면 더 정확한 결과를 얻을 수 있습니다. 소요 시간은 약 3분입니다.`,
    },
    {
      question: `${quizTitle} 결과는 몇 가지 유형이 있나요?`,
      answer: `총 16가지 유형이 있습니다. 각 유형은 MBTI의 16가지 성격 유형을 기반으로 하며, 당신의 선택에 따라 나의 성격 특성을 재미있게 알아볼 수 있습니다.`,
    },
    {
      question: "이 테스트는 무료인가요?",
      answer:
        "네, 모든 테스트는 완전 무료로 이용하실 수 있습니다. 회원가입이나 결제 없이 바로 시작하실 수 있습니다.",
    },
    {
      question: "테스트 결과를 공유할 수 있나요?",
      answer:
        "네, 테스트 결과는 SNS(카카오톡, 페이스북, 트위터 등)를 통해 공유하실 수 있습니다. 친구들과 함께 재미있는 결과를 비교해보세요!",
    },
  ];
}

export function getIntroHighlights(quizTitle: string): string[] {
  return [
    `${withTopic(quizTitle)} 회원가입·결제 없이 빠르게 완료할 수 있어요.`,
    "실제 습관을 기반으로 답하면 이상적인 자아보다 더 정확한 결과를 얻을 수 있어요.",
    "나중에 다시 해보면 상황·기분·타이밍에 따라 성향이 어떻게 달라지는지 확인할 수 있어요.",
  ];
}

export function getIntroUseCases(quizTitle: string): string[] {
  return [
    `${withTopic(quizTitle)} 명확한 주제와 빠른 결과를 원하는 분께 딱 맞아요.`,
    "결과를 친구·파트너와 공유하며 비교해보고 싶을 때도 유용해요.",
    "다른 테스트와 비교해서 같은 성향 패턴이 반복되는지 확인하는 데도 좋아요.",
  ];
}

export function getIntroLandingParagraphs(quizTitle: string): string[] {
  const lowerTitle = quizTitle.toLowerCase();

  if (lowerTitle.includes("k-drama") || lowerTitle.includes("드라마")) {
    return [
      "드라마 캐릭터 유형이 실제 사회적 행동과 어떻게 연결되는지 알고 싶은 분께 최적이에요.",
      "갈등·연애·그룹 상황에서 나의 반응을 비교하는 게 가장 강력한 활용 방법이에요. 단순한 팬덤 레이블이 아닌 행동 패턴에 가까운 결과를 얻을 수 있어요.",
    ];
  }

  if (
    lowerTitle.includes("idol") ||
    lowerTitle.includes("아이돌") ||
    lowerTitle.includes("k-pop")
  ) {
    return [
      "팀·친구 모임 속에서 내가 자연스럽게 맡는 역할을 빠르게 알고 싶은 분께 잘 맞아요.",
      "셀럽 팬덤이 아닌 실제 그룹 내 에너지 방향이 포인트예요. 리더·비주얼·퍼포머·분위기 메이커 중 어디에 해당하는지 확인해보세요.",
    ];
  }

  if (lowerTitle.includes("pet") || lowerTitle.includes("반려")) {
    return [
      "감정 스타일·루틴 성향·동행 욕구를 동물 매칭으로 가볍게 파악하고 싶을 때 유용해요.",
      "실제 일상 리듬·감수성·원하는 상호작용 수준과 비교할수록 더 가치 있는 결과가 나와요.",
    ];
  }

  if (lowerTitle.includes("ramen") || lowerTitle.includes("라면")) {
    return [
      "익숙한 음식 선택 패턴과 성격 해석을 연결하는 테스트예요.",
      "메뉴 자체보다 어떻게 커스텀하고, 단순화하고, 반복하는가가 핵심 신호예요. 그 부분에서 결과가 실용적으로 연결돼요.",
    ];
  }

  if (lowerTitle.includes("study") || lowerTitle.includes("공부")) {
    return [
      "집중·반복·필기·시험 준비에 실제로 적용할 수 있는 공부 스타일 분석을 원하는 분께 딱이에요.",
      "이상적인 모습이 아닌 실제 학습 루틴과 비교할 때 가장 유용한 결과를 얻을 수 있어요.",
    ];
  }

  if (lowerTitle.includes("alarm") || lowerTitle.includes("기상")) {
    return [
      "알람 습관을 단순한 의지력 문제가 아닌 루틴 설계 관점에서 이해하는 데 도움이 돼요.",
      "알람 방식·기상 후 첫 행동·저녁 마무리 습관을 하나의 루프로 비교해보면 더 실용적인 결과를 얻을 수 있어요.",
    ];
  }

  return [
    `${withTopic(quizTitle)} 짧은 선택지를 통해 나만의 습관·성격 패턴을 빠르게 파악하는 테스트예요.`,
    "결과는 현재 나의 선호 패턴을 실용적으로 해석하는 도구로 활용하세요. 이상적인 자아보다 실제 반복 행동에 기반해 답할 때 더 정확해요.",
  ];
}

export function getListingFAQs(): Array<{ question: string; answer: string }> {
  return [
    {
      question: "테몬의 MBTI 테스트 모음은 무료인가요?",
      answer:
        "네. 테몬의 MBTI 테스트 모음과 성격 테스트 모음은 가입이나 결제 없이 무료로 이용할 수 있습니다. 대부분 짧은 문항으로 구성되어 바로 시작하기 좋습니다.",
    },
    {
      question: "테몬은 어떤 테스트 사이트인가요?",
      answer:
        "테몬은 무료 MBTI 테스트, 성격 테스트, 취향 테스트, 재밌는 심리테스트를 주제별로 모아 둔 한국어 테스트 사이트입니다.",
    },
    {
      question: "처음 방문하면 어떤 테스트부터 하면 좋나요?",
      answer:
        "처음이라면 인기 테스트나 최신 테스트를 먼저 추천합니다. 관심사가 뚜렷하다면 음식, 연애, 생활 습관, 직장, 디지털처럼 가까운 카테고리에서 고르세요.",
    },
    {
      question: "테스트 결과는 전문 심리 진단인가요?",
      answer:
        "아니요. 테몬의 테스트 결과는 가볍게 즐기는 성향 분석 콘텐츠입니다. 자기 이해와 친구와의 대화 소재로 활용하는 것이 좋습니다.",
    },
  ];
}

/**
 * 홈페이지 FAQ 단일 소스. 화면(FAQSection/details)과 JSON-LD FAQPage 구조화
 * 데이터가 서로 다른 문항 집합을 쓰면 Google structured data 정책(R06,
 * "표시 콘텐츠와 구조화 데이터 일치")을 위반한다. app/page.tsx(JSON-LD)와
 * app/home-client.tsx(화면)가 반드시 이 함수 하나만 사용한다.
 */
export function getHomeFAQs(): Array<{ question: string; answer: string }> {
  return [
    {
      question: "테몬 MBTI 테스트 모음은 무료인가요?",
      answer: "네. 가입이나 결제 없이 무료로 이용할 수 있습니다.",
    },
    {
      question: "테몬은 어떤 테스트 사이트인가요?",
      answer:
        "MBTI 테스트 모음, 성격 테스트 모음, 취향 테스트를 주제별로 제공하는 무료 테스트 사이트입니다.",
    },
    {
      question: "처음 방문했다면 어떤 테스트를 고르면 좋나요?",
      answer:
        "처음이라면 전체 테스트 목록에서 음식, 연애, 생활, 아이돌처럼 관심 있는 주제를 먼저 고르는 것을 추천합니다.",
    },
    {
      question: "테스트 결과는 정확한 진단인가요?",
      answer:
        "아닙니다. 테몬의 결과는 오락과 자기 이해를 위한 성향 분석 콘텐츠이며 전문적인 심리·의료 진단이 아닙니다.",
    },
    {
      question: "결과를 공유할 수 있나요?",
      answer:
        "네. 결과 페이지는 친구와 비교하고 공유하기 좋게 구성되어 있습니다.",
    },
  ];
}

export function getDefaultResultFAQs(
  quizTitle: string,
  resultName: string,
): Array<{ question: string; answer: string }> {
  return [
    {
      question: `${quizTitle}에서 ${resultName} 결과는 어떤 뜻인가요?`,
      answer: `${resultName} 결과는 이 테스트에서 드러난 주요 선택 패턴을 설명합니다. 고정된 성격 라벨이 아니라 나의 선호를 빠르게 해석하는 참고 자료로 활용하세요.`,
    },
    {
      question: "다시 테스트하면 결과가 달라질 수 있나요?",
      answer:
        "네. 당시의 기분, 상황, 선택 기준에 따라 결과가 달라질 수 있습니다. 이는 모순이라기보다 상황별 선호가 달라질 수 있다는 신호로 보면 됩니다.",
    },
    {
      question: "이 결과 페이지는 어떻게 활용하면 좋나요?",
      answer:
        "특징, 주의점, 추천 내용을 빠르게 확인한 뒤 실제 행동과 비교해보세요. 나를 잘 아는 사람과 공유해 서로의 선택 패턴을 비교해보는 것도 좋습니다.",
    },
  ];
}

export function generateMbtiResultMetadata(config: {
  quizTitle: string;
  resultName: string;
  resultCode: string;
  summary: string;
  canonical: string;
}): Metadata {
  const fullUrl = `${baseUrl}${config.canonical}`;
  const title = `${config.quizTitle} 결과 - ${config.resultName} (${config.resultCode}) | 테몬`;

  return {
    title,
    description: config.summary,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: config.canonical,
    },
    openGraph: {
      title,
      description: config.summary,
      type: "website",
      url: fullUrl,
      siteName,
      locale: "ko_KR",
      images: [
        {
          url: `${baseUrl}/api/og?title=${encodeURIComponent(config.resultName)}&desc=${encodeURIComponent(config.resultCode)}`,
          width: 1200,
          height: 630,
          alt: config.resultName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: config.summary,
      images: [
        `${baseUrl}/api/og?title=${encodeURIComponent(config.resultName)}&desc=${encodeURIComponent(config.resultCode)}`,
      ],
    },
    robots: noindexFollowRobots,
  };
}

export function generateGenericResultMetadata(config: {
  quizTitle: string;
  title: string;
  description: string;
  canonical: string;
}): Metadata {
  const fullUrl = `${baseUrl}${config.canonical}`;
  const title = `${config.quizTitle} 결과 | ${config.title} | 테몬`;

  return {
    title,
    description: config.description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: config.canonical,
    },
    openGraph: {
      title,
      description: config.description,
      type: "website",
      url: fullUrl,
      siteName,
      locale: "ko_KR",
      images: [
        {
          url: `${baseUrl}/api/og?title=${encodeURIComponent(config.quizTitle)}&desc=${encodeURIComponent(config.title)}`,
          width: 1200,
          height: 630,
          alt: config.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: config.description,
      images: [
        `${baseUrl}/api/og?title=${encodeURIComponent(config.quizTitle)}&desc=${encodeURIComponent(config.title)}`,
      ],
    },
    robots: noindexFollowRobots,
  };
}

/**
 * 결과 페이지(/results/{quizId}) 공통 메타데이터.
 * 결과 화면은 클라이언트에서 그려지므로, 공유 미리보기에 사이트 기본 제목 대신
 * 퀴즈 이름이 보이도록 레이아웃에서 이 값을 쓴다. 검색 색인은 하지 않는다.
 */
export function generateResultRouteMetadata(quizId: string, quizName: string): Metadata {
  const name = quizName.trim();
  const description = `${name} 결과예요. 나와 가까운 유형과 설명을 보고 친구 결과와 비교해 보세요.`;
  return generateGenericResultMetadata({
    quizTitle: name,
    title: "내 유형 보기",
    description,
    canonical: `/results/${quizId}`,
  });
}

/**
 * Generate metadata for test pages (/test/page.tsx)
 * These are client component pages, so we need a server wrapper
 */
/**
 * 문항 진행 페이지(/tests/{quizId}/test)용 메타데이터.
 * 이 페이지들은 "use client"라 자체 metadata를 export할 수 없어서,
 * 각 test/layout.tsx가 이 함수로 퀴즈별 제목·대표 주소·noindex를 지정한다.
 * 없으면 상위 app/tests 레이아웃이나 루트 레이아웃의 제목과 canonical을 물려받는다.
 */
export function generateQuestionFlowMetadata(quizId: string, quizName: string): Metadata {
  const quizTitle = quizName.replace(/\s*테스트$/, "");
  return generateTestPageMetadata({
    quizId,
    quizTitle,
    shortDescription: `${quizName} 문항 진행 페이지. 답을 고르면 나와 가까운 유형을 알려드려요.`,
    fullDescription: `${quizName} 문항에 답하고 나와 가장 가까운 결과 유형을 확인해 보세요. 가입 없이 무료로 진행할 수 있습니다.`,
    keywords: `${quizName}, 성격 테스트, 무료 테스트`,
    canonical: `/tests/${quizId}/test`,
  });
}

export function generateTestPageMetadata(config: {
  quizId: string;
  quizTitle: string;
  shortDescription: string;
  fullDescription: string;
  keywords: string;
  canonical: string;
}): Metadata {
  const baseUrl = "https://temon.kr";
  const fullUrl = `${baseUrl}${config.canonical}`;

  return {
    title: `${config.quizTitle} 테스트 진행 | 무료 성격 테스트 | 테몬`,
    description: config.shortDescription,
    keywords: config.keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: config.canonical,
    },
    openGraph: {
      title: `${config.quizTitle} 테스트 진행`,
      description: config.fullDescription,
      type: "website",
      url: fullUrl,
      siteName: "테몬",
      locale: "ko_KR",
      images: [
        {
          url: `${baseUrl}/api/og?title=${encodeURIComponent(config.quizTitle)}&desc=${encodeURIComponent("지금 바로 테스트를 시작해보세요!")}`,
          width: 1200,
          height: 630,
          alt: config.quizTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${config.quizTitle} 테스트 진행`,
      description: config.fullDescription,
      images: [
        `${baseUrl}/api/og?title=${encodeURIComponent(config.quizTitle)}&desc=${encodeURIComponent("지금 바로 테스트를 시작해보세요!")}`,
      ],
    },
    robots: noindexFollowRobots,
  };
}

/**
 * Generate metadata for result pages (/results/{slug}/page.tsx)
 */
export function generateResultPageMetadata(config: {
  quizId: string;
  quizTitle: string;
  resultType?: string;
  shortDescription: string;
  fullDescription: string;
  keywords: string;
  canonical: string;
}): Metadata {
  const baseUrl = "https://temon.kr";
  const fullUrl = `${baseUrl}${config.canonical}`;
  const title = config.resultType
    ? `${config.quizTitle} 결과 - ${config.resultType} 유형 | 테몬`
    : `${config.quizTitle} 결과 | 무료 성격 테스트 | 테몬`;

  return {
    title,
    description: config.shortDescription,
    keywords: config.keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: config.canonical,
    },
    openGraph: {
      title,
      description: config.fullDescription,
      type: "website",
      url: fullUrl,
      siteName: "테몬",
      locale: "ko_KR",
      images: [
        {
          url: `${baseUrl}/api/og?title=${encodeURIComponent(title)}&desc=${encodeURIComponent("나의 결과는?")}`,
          width: 1200,
          height: 630,
          alt: `${config.quizTitle} 결과`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: config.fullDescription,
      images: [
        `${baseUrl}/api/og?title=${encodeURIComponent(title)}&desc=${encodeURIComponent("나의 결과는?")}`,
      ],
    },
    robots: noindexFollowRobots,
  };
}

/**
 * Generate unique title and description for test pages
 * Prevents duplicate title/description issues in Naver Webmaster Tools
 */
/**
 * Trim text to at most `max` characters without cutting a word in half.
 * Prefers the last sentence end that keeps at least half the budget, then the last space.
 */
export function trimAtBoundary(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const window = clean.slice(0, max);
  let sentenceEnd = -1;
  for (const match of window.matchAll(/[.!?。](?=\s|$)/g)) {
    sentenceEnd = (match.index ?? -1) + 1;
  }
  if (sentenceEnd >= Math.floor(max / 2)) return clean.slice(0, sentenceEnd);
  const room = clean.slice(0, max - 1);
  const lastSpace = room.lastIndexOf(" ");
  const cut = lastSpace >= Math.floor(max / 2) ? room.slice(0, lastSpace) : room;
  return `${cut.replace(/[\s,·:;]+$/, "")}…`;
}

export function generateUniqueTestMetadata(config: {
  testName: string;
  questionCount: number;
  avgMinutes: number;
  resultTypeCount: number;
  testCategory: string;
  testDescription: string;
  keywords: string;
  canonical: string;
}): Metadata {
  const baseUrl = "https://temon.kr";
  const fullUrl = `${baseUrl}${config.canonical}`;

  // 고유한 제목 생성 (네이버 40자 기준 우선)
  const intent = inferTestIntent(config.testName, config.testCategory);
  const uniqueTitle = buildQuizTitle(config.testName, intent);

  // Naver 최적화: 80자 이하 설명. 단어 중간에서 끊기지 않게 문장/어절 경계에서 자른다.
  const shortDescription = trimAtBoundary(config.testDescription, 80);

  // Fixed copy can misstate counts for DB-backed quizzes.
  const facts = [
    Number.isSafeInteger(config.questionCount) && config.questionCount > 0 ? `${config.questionCount}문항` : "",
    Number.isSafeInteger(config.avgMinutes) && config.avgMinutes > 0 ? `약 ${config.avgMinutes}분` : "",
    Number.isSafeInteger(config.resultTypeCount) && config.resultTypeCount > 0 ? `결과 ${config.resultTypeCount}가지` : "",
  ].filter(Boolean).join(" · ");
  // 제목 뒤에 조사를 붙이면 "…알아볼까요?로 알아보는"처럼 어색해지므로 설명문을 앞에 두고 사실 정보를 뒤에 붙인다.
  const description = [config.testDescription.trim(), facts ? `(${facts})` : ""].filter(Boolean).join(" ");
  const fullDescription = trimAtBoundary(description || `${config.testName} 무료 ${intent} 테스트`, 160);

  return {
    title: uniqueTitle,
    description: shortDescription,
    keywords: config.keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: config.canonical,
    },
    openGraph: {
      title: uniqueTitle,
      description: fullDescription,
      type: "website",
      url: fullUrl,
      siteName,
      locale: "ko_KR",
      images: [
        {
          url: `${baseUrl}/api/og?title=${encodeURIComponent(config.testName)}&desc=${encodeURIComponent(shortDescription)}`,
          width: 1200,
          height: 630,
          alt: config.testName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: uniqueTitle,
      description: fullDescription,
      images: [
        `${baseUrl}/api/og?title=${encodeURIComponent(config.testName)}&desc=${encodeURIComponent(shortDescription)}`,
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
