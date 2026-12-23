import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("weekend-food", "주말 음식 선택 테스트")

export default function WeekendFoodQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
