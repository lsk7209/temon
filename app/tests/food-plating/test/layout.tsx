import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-plating", "음식 접시 배치 스타일 테스트")

export default function FoodPlatingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
