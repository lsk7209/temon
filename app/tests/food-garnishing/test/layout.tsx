import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-garnishing", "음식 장식 스타일 테스트")

export default function FoodGarnishingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
