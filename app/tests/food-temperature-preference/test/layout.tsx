import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-temperature-preference", "음식 온도 세밀 선호도 테스트")

export default function FoodTemperaturePreferenceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
