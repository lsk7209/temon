import type { Metadata } from "next"
import { generateTestPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "백설공주 에겐테토 테스트 진행 중. 10문항으로 나의 유형 확인!"
// Full description for Google/AI
const fullDescription = "백설공주 에겐테토 테스트를 진행해보세요! 백설공주 이야기 속 선택에 관한 10개의 질문에 답하면 4가지 에겐테토 유형 중 나와 가장 가까운 결과를 알려드려요."

export const metadata: Metadata = generateTestPageMetadata({
  quizId: "snowwhite-mbti",
  quizTitle: "백설공주 에겐테토 테스트",
  shortDescription,
  fullDescription,
  keywords: "백설공주, 에겐테토, 성격 테스트",
  canonical: "/snowwhite-mbti/test",
})

export default function SnowwhiteMBTITestLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
