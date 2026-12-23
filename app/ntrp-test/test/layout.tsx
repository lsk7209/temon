import type { Metadata } from "next"
import { generateTestPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "NTRP 테스트 진행 중. 15문항으로 나의 유형 확인!"
// Full description for Google/AI
const fullDescription = "NTRP 테스트를 진행해보세요! 테니스 기술에 관한 15개의 질문에 답하면 NTRP 레벨 중 나와 가장 가까운 결과를 알려드려요."

export const metadata: Metadata = generateTestPageMetadata({
  quizId: "ntrp-test",
  quizTitle: "NTRP 테스트",
  shortDescription,
  fullDescription,
  keywords: "NTRP, 테니스 실력, 테니스 레벨",
  canonical: "/ntrp-test/test",
})

export default function NtrpTestTestLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
