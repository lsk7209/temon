import type { MbtiResultRecord } from "@/components/quiz/mbti-result-page"

const MBTI_TYPES = [
  "ISTJ",
  "ISFJ",
  "INFJ",
  "INTJ",
  "ISTP",
  "ISFP",
  "INFP",
  "INTP",
  "ESTP",
  "ESFP",
  "ENFP",
  "ENTP",
  "ESTJ",
  "ESFJ",
  "ENFJ",
  "ENTJ",
] as const

const energyLabels = {
  E: { name: "함께 고르는", trait: "주변 사람과 이야기하면서 고를 브랜드를 정해요." },
  I: { name: "혼자 비교하는", trait: "정하기 전에 혼자 조용히 비교해 보는 편이에요." },
}

const styleLabels = {
  S: { name: "익숙한 맛", trait: "먹어 본 맛과 검증된 브랜드를 믿어요." },
  N: { name: "신메뉴 탐험", trait: "새 메뉴와 뜻밖의 출시 소식을 직접 먹어 보는 걸 좋아해요." },
}

const decisionLabels = {
  T: { name: "가성비", trait: "가격, 품질, 맛이 늘 같은지를 먼저 따져요." },
  F: { name: "감성", trait: "분위기와 추억, 브랜드가 주는 느낌을 중요하게 여겨요." },
}

const habitLabels = {
  J: { name: "단골형", trait: "마음에 든 브랜드로 꾸준히 돌아가요." },
  P: { name: "그때그때형", trait: "그날 상황에 따라 브랜드를 자유롭게 바꿔요." },
}

function buildFoodBrandResult(mbti: string): MbtiResultRecord {
  const [energy, style, decision, habit] = mbti.split("") as [
    keyof typeof energyLabels,
    keyof typeof styleLabels,
    keyof typeof decisionLabels,
    keyof typeof habitLabels,
  ]

  return {
    mbti,
    name: `${energyLabels[energy].name} ${styleLabels[style].name}·${decisionLabels[decision].name} ${habitLabels[habit].name}`,
    summary: "음식 브랜드를 고르는 방식이 맛, 기분, 구매 습관에서 비슷한 패턴으로 반복돼요.",
    traits: [
      energyLabels[energy].trait,
      styleLabels[style].trait,
      decisionLabels[decision].trait,
      habitLabels[habit].trait,
    ],
    presets: {
      favoriteMenu: [
        style === "S" ? "실패 없는 인기 메뉴 몇 개를 정해 두고 먹어요." : "계절 메뉴와 한정 메뉴를 돌아가며 먹어 봐요.",
        decision === "T" ? "추가 메뉴를 넣기 전에 값어치가 있는지 따져 봐요." : "기억에 남거나 재미있어 보이는 메뉴를 더해요.",
      ],
      shoppingStyle: [
        energy === "E" ? "좋았던 메뉴를 바로 주변에 추천해요." : "혼자만의 순위를 조용히 쌓아 가요.",
        habit === "J" ? "매번 같은 앱과 같은 순서로 주문해요." : "쿠폰, 기분, 시간대에 맞춰 주문처를 바꿔요.",
      ],
      loyalty: [
        habit === "J" ? "맛이 꾸준하면 오래 단골로 남아요." : "브랜드가 새롭고 재미있을 때만 계속 찾아요.",
      ],
    },
    pitfalls: [
      decision === "F" ? "다시 먹었을 때의 만족보다 브랜드 이미지에 더 끌릴 수 있어요." : "첫 주문이 평범하면 괜찮은 브랜드도 너무 빨리 빼 버릴 수 있어요.",
      habit === "J" ? "늘 같은 주문을 하다 보면 더 나은 선택지를 놓칠 수 있어요." : "믿고 먹을 단골 브랜드가 좀처럼 생기지 않을 수 있어요.",
    ],
    recommend: [
      energy === "E" ? "함께 나눠 먹거나 단체 주문 혜택이 있는 브랜드가 잘 맞아요." : "재주문이 간단하고 맛이 예측 가능한 브랜드가 잘 맞아요.",
      style === "N" ? "신메뉴가 꾸준히 나오는 브랜드여야 오래 즐겨요." : "유행보다 한결같은 맛이 더 중요해요.",
    ],
  }
}

export const FOOD_BRAND_RESULTS: Record<string, MbtiResultRecord> = Object.fromEntries(
  MBTI_TYPES.map((mbti) => [mbti, buildFoodBrandResult(mbti)])
)
