import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-layering", "음식 층별 먹기 스타일 테스트")

export default function FoodLayeringQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
