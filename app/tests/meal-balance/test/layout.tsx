import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-balance", "식사 균형 테스트")

export default function MealBalanceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
