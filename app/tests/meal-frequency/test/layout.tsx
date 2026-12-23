import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-frequency", "식사 빈도 테스트")

export default function MealFrequencyQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
