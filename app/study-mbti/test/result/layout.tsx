import type { Metadata } from "next"
import { generateResultPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "공부 MBTI 결과 확인. 나의 유형은?"
// Full description for Google/AI
const fullDescription = "공부 MBTI 결과를 확인해보세요! 16가지 학습 유형 중 나의 유형과 특징을 알아보고 친구들과 결과를 비교해보세요."

export const metadata: Metadata = generateResultPageMetadata({
  quizId: "study-mbti",
  quizTitle: "공부 MBTI",
  shortDescription,
  fullDescription,
  keywords: "공부 MBTI, 학습 습관 테스트, 성격 테스트, 결과",
  canonical: "/study-mbti/test/result",
})

export default function StudyMBTIResultLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
