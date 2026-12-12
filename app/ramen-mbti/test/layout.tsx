import type { Metadata } from "next"
import { generateTestPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "라면 MBTI 진행 중. 12문항으로 나의 유형 확인!"
// Full description for Google/AI
const fullDescription = "라면 MBTI를 진행해보세요! 라면 취향에 관한 12개의 질문에 답하면 16가지 라면 유형 중 나와 가장 가까운 결과를 알려드려요."

export const metadata: Metadata = generateTestPageMetadata({
  quizId: "ramen-mbti",
  quizTitle: "라면 MBTI",
  shortDescription,
  fullDescription,
  keywords: "라면 MBTI, 라면 테스트, 성격 테스트",
  canonical: "/ramen-mbti/test",
})

export default function RamenMBTITestLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
