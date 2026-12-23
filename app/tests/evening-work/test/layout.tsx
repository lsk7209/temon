import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-work", "저녁 업무 처리 테스트")

export default function EveningWorkQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
