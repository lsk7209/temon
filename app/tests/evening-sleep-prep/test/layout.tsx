import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-sleep-prep", "잠들기 전 준비 테스트")

export default function EveningSleepPrepQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
