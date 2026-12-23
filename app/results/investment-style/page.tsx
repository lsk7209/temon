import type { Metadata } from "next"
import { MbtiResultPage } from "@/components/quiz/mbti-result-page"
import { INVESTMENT_STYLE_RESULTS } from "@/lib/data/investment-style-results"
import { generateMbtiResultMetadata } from "@/lib/quiz-seo-utils"

const defaultResult = INVESTMENT_STYLE_RESULTS.ISTJ

export const metadata: Metadata = generateMbtiResultMetadata({
  quizTitle: "주식 투자 스타일 테스트",
  resultName: defaultResult.name,
  resultCode: defaultResult.mbti,
  summary: defaultResult.summary,
  canonical: "/results/investment-style",
})

export default function InvestmentStyleResultPage() {
  return (
    <MbtiResultPage
      testId="investment-style"
      quizTitle="주식 투자 스타일 테스트"
      testPath="/tests/investment-style/test"
      results={INVESTMENT_STYLE_RESULTS}
      theme={{
        page: "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950",
        accent: "from-green-500 to-emerald-500",
        spinner: "border-green-600",
      }}
    />
  )
}
