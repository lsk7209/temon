import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("market-choice", "시장 선택 스타일 테스트")

export default function MarketChoiceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
