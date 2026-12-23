import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-order", "식사 순서 테스트")

export default function MealOrderQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
