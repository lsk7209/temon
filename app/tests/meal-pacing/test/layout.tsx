import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-pacing", "식사 속도 테스트")

export default function MealPacingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
