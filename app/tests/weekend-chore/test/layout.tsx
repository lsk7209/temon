import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("weekend-chore", "주말 집안일 테스트")

export default function WeekendChoreQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
