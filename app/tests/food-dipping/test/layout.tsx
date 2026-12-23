import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-dipping", "찍어 먹기 스타일 테스트")

export default function FoodDippingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
