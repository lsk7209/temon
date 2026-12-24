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

function buildSpiceToleranceResult(mbti: string): MbtiResultRecord {
  const [energy, style, decision, habit] = mbti.split("")

  return {
    mbti,
    name: `${energy === "E" ? "과감한" : "차분한"} ${style === "S" ? "익숙한 매운맛" : "매운맛 탐험"}·${decision === "T" ? "맛 분석" : "짜릿함 추구"} ${habit === "J" ? "꾸준형" : "기분따라형"}`,
    summary: "매운맛을 견디는 힘은 맵기 자체보다 도전, 맛, 회복을 대하는 방식에서 더 잘 드러나요.",
    traits: [
      energy === "E" ? "매운 음식을 함께 즐기는 도전으로 여겨요." : "내 속도와 한계에 맞춰 먹어요.",
      style === "S" ? "믿을 수 있는 익숙한 맵기를 좋아해요." : "색다른 고추 맛과 새 메뉴를 즐겨요.",
      decision === "T" ? "맵기와 맛의 완성도를 따로 따져요." : "매운맛이 주는 짜릿한 기분을 좋아해요.",
      habit === "J" ? "정해 둔 맵기 단계를 지켜요." : "기분과 호기심에 따라 맵기를 바꿔요.",
    ],
    presets: {
      orderStyle: [
        style === "S" ? "먹어 본 메뉴로 다시 돌아가요." : "새로 나온 매운맛 도전 메뉴를 찾아다녀요.",
        decision === "T" ? "맛의 균형과 깊이로 음식을 평가해요." : "얼마나 짜릿하고 만족스러운지로 평가해요.",
      ],
      recovery: [
        habit === "J" ? "매운맛을 달랠 음료와 순서를 정해 두고 있어요." : "그때그때 반찬과 음료로 매운맛을 달래요.",
      ],
      sharing: [
        energy === "E" ? "매운 음식을 여럿이 함께하는 이벤트로 만들어요." : "작고 조용하게 맛보는 편을 좋아해요.",
      ],
    },
    pitfalls: [
      style === "N" ? "맛보다 새로움을 더 좇을 수 있어요." : "색다른 메뉴를 너무 빨리 낮게 볼 수 있어요.",
      habit === "P" ? "분위기에 휩쓸려 내 한계를 넘길 수 있어요." : "익숙한 맵기에만 머물 수 있어요.",
    ],
    recommend: [
      decision === "T" ? "맵기와 깊은 맛이 균형을 이룬 가게가 잘 맞아요." : "매운맛을 특별한 경험으로 만들어 주는 가게가 잘 맞아요.",
      energy === "E" ? "매운맛 챌린지 같은 도전형 외식이 잘 맞아요." : "한 곳을 집중해서 맛보고 다시 찾는 방식이 잘 맞아요.",
    ],
  }
}

export const SPICE_TOLERANCE_RESULTS: Record<string, MbtiResultRecord> = Object.fromEntries(
  MBTI_TYPES.map((mbti) => [mbti, buildSpiceToleranceResult(mbti)])
)
