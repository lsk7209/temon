import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-garnishing-style", "음식 장식 선호도 테스트")

export default function FoodGarnishingStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
