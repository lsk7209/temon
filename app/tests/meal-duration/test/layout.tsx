import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-duration", "식사 시간 테스트")

export default function MealDurationQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
