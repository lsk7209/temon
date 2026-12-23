import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-aroma", "음식 향 선호도 테스트")

export default function FoodAromaQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
