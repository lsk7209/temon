import type { Metadata } from "next"
import { generateResultPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "백설공주 에겐테토 테스트 결과 확인. 나의 유형은?"
// Full description for Google/AI
const fullDescription = "백설공주 에겐테토 테스트 결과를 확인해보세요! 4가지 에겐테토 유형 중 나의 유형과 특징을 알아보고 친구들과 결과를 비교해보세요."

export const metadata: Metadata = generateResultPageMetadata({
  quizId: "snowwhite-mbti",
  quizTitle: "백설공주 에겐테토 테스트",
  shortDescription,
  fullDescription,
  keywords: "백설공주, 에겐테토, 성격 테스트, 결과",
  canonical: "/snowwhite-mbti/test/result",
})

export default function SnowwhiteMBTIResultLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
