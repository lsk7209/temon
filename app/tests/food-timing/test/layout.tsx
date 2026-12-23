import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-timing", "식사 시간대 테스트")

export default function FoodTimingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
