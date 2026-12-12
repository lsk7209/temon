import type { Metadata } from "next"
import { generateResultPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "라면 MBTI 결과 확인. 나의 유형은?"
// Full description for Google/AI
const fullDescription = "라면 MBTI 결과를 확인해보세요! 16가지 라면 유형 중 나의 유형과 특징을 알아보고 친구들과 결과를 비교해보세요."

export const metadata: Metadata = generateResultPageMetadata({
  quizId: "ramen-mbti",
  quizTitle: "라면 MBTI",
  shortDescription,
  fullDescription,
  keywords: "라면 MBTI, 라면 테스트, 성격 테스트, 결과",
  canonical: "/ramen-mbti/test/result",
})

export default function RamenMBTIResultLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
