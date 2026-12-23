import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-temperature", "음식 온도 선호도 테스트")

export default function FoodTemperatureQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
