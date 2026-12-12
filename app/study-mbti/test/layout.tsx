import type { Metadata } from "next"
import { generateTestPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "공부 MBTI 진행 중. 12문항으로 나의 유형 확인!"
// Full description for Google/AI
const fullDescription = "공부 MBTI를 진행해보세요! 공부 습관에 관한 12개의 질문에 답하면 16가지 학습 유형 중 나와 가장 가까운 결과를 알려드려요."

export const metadata: Metadata = generateTestPageMetadata({
  quizId: "study-mbti",
  quizTitle: "공부 MBTI",
  shortDescription,
  fullDescription,
  keywords: "공부 MBTI, 학습 습관 테스트, 성격 테스트",
  canonical: "/study-mbti/test",
})

export default function StudyMBTITestLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
