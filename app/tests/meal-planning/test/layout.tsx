import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-planning", "식사 계획 스타일 테스트")

export default function MealPlanningQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
