import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-breakfast", "아침 식사 스타일 테스트")

export default function MorningBreakfastQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
