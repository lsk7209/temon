import type { Metadata } from "next"
import { generateResultPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "반려동물 MBTI 결과 확인. 나의 유형은?"
// Full description for Google/AI
const fullDescription = "반려동물 MBTI 결과를 확인해보세요! 16가지 찰떡 펫 유형 중 나의 유형과 특징을 알아보고 친구들과 결과를 비교해보세요."

export const metadata: Metadata = generateResultPageMetadata({
  quizId: "pet-mbti",
  quizTitle: "반려동물 MBTI",
  shortDescription,
  fullDescription,
  keywords: "반려동물 MBTI, 펫 테스트, 성격 테스트, 결과",
  canonical: "/pet-mbti/test/result",
})

export default function PetMBTIResultLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
