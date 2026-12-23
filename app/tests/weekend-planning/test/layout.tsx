import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("weekend-planning", "주말 계획 세우기 테스트")

export default function WeekendPlanningQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
