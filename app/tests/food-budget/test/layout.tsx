import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-budget", "음식 예산 관리 스타일 테스트")

export default function FoodBudgetQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
