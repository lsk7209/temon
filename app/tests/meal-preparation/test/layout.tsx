import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-preparation", "식사 준비 스타일 테스트")

export default function MealPreparationQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
