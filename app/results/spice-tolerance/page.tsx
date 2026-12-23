import type { Metadata } from "next"
import { MbtiResultPage } from "@/components/quiz/mbti-result-page"
import { SPICE_TOLERANCE_RESULTS } from "@/lib/data/spice-tolerance-results"
import { generateMbtiResultMetadata } from "@/lib/quiz-seo-utils"

const defaultResult = SPICE_TOLERANCE_RESULTS.ISTJ

export const metadata: Metadata = generateMbtiResultMetadata({
  quizTitle: "매운맛 선호도 테스트",
  resultName: defaultResult.name,
  resultCode: defaultResult.mbti,
  summary: defaultResult.summary,
  canonical: "/results/spice-tolerance",
})

export default function SpiceToleranceResultPage() {
  return (
    <MbtiResultPage
      testId="spice-tolerance"
      quizTitle="매운맛 선호도 테스트"
      testPath="/tests/spice-tolerance/test"
      results={SPICE_TOLERANCE_RESULTS}
      theme={{
        page: "bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950",
        accent: "from-red-500 to-orange-500",
        spinner: "border-red-600",
      }}
    />
  )
}
