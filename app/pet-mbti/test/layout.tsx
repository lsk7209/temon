import type { Metadata } from "next"
import { generateTestPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "반려동물 MBTI 진행 중. 12문항으로 나의 유형 확인!"
// Full description for Google/AI
const fullDescription = "반려동물 MBTI를 진행해보세요! 생활 습관에 관한 12개의 질문에 답하면 16가지 찰떡 펫 유형 중 나와 가장 가까운 결과를 알려드려요."

export const metadata: Metadata = generateTestPageMetadata({
  quizId: "pet-mbti",
  quizTitle: "반려동물 MBTI",
  shortDescription,
  fullDescription,
  keywords: "반려동물 MBTI, 펫 테스트, 성격 테스트",
  canonical: "/pet-mbti/test",
})

export default function PetMBTITestLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
