import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-group", "단체 식사 스타일 테스트")

export default function MealGroupQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
