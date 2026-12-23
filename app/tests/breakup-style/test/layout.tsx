import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("breakup-style", "이별 후유증 유형 테스트")

export default function BreakupStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
