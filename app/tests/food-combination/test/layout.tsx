import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-combination", "음식 조합 스타일 테스트")

export default function FoodCombinationQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
