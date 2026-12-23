import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-shower", "아침 샤워 습관 테스트")

export default function MorningShowerQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
