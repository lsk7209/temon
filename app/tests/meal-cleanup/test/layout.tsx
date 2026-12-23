import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-cleanup", "식사 후 정리 스타일 테스트")

export default function MealCleanupQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
