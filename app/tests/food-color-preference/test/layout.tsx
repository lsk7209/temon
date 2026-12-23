import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-color-preference", "음식 색상 선호도 테스트")

export default function FoodColorPreferenceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
