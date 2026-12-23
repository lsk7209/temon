import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-crispy", "바삭함 선호도 테스트")

export default function FoodCrispyQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
