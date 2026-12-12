import type { Metadata } from "next"
import { generateResultPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "NTRP 테스트 결과 확인. 나의 유형은?"
// Full description for Google/AI
const fullDescription = "NTRP 테스트 결과를 확인해보세요! NTRP 레벨 중 나의 유형과 특징을 알아보고 친구들과 결과를 비교해보세요."

export const metadata: Metadata = generateResultPageMetadata({
  quizId: "ntrp-test",
  quizTitle: "NTRP 테스트",
  shortDescription,
  fullDescription,
  keywords: "NTRP, 테니스 실력, 테니스 레벨, 결과",
  canonical: "/ntrp-test/test/result",
})

export default function NtrpTestResultLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
