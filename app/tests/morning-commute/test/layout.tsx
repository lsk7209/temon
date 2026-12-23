import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-commute", "출근길 습관 테스트")

export default function MorningCommuteQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
