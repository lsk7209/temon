import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-seasoning", "양념 사용 스타일 테스트")

export default function FoodSeasoningQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
