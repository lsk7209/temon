import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-portion", "음식 양 선호도 테스트")

export default function FoodPortionQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
