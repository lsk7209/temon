import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("weekend-balance", "주말 균형잡기 테스트")

export default function WeekendBalanceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
