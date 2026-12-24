import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-seasoning", "양념 선택 습관 테스트")

export default function FoodSeasoningQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
