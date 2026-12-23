import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-solo", "혼밥 스타일 테스트")

export default function MealSoloQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
