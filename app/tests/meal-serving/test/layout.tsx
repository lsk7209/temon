import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-serving", "음식 나누기 스타일 테스트")

export default function MealServingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
