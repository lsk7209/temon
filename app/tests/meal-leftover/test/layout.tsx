import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-leftover", "남은 음식 처리 스타일 테스트")

export default function MealLeftoverQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
