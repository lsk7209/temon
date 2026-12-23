import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("investment-style", "주식 투자 스타일 테스트")

export default function InvestmentStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
