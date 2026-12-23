import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("lunch-decider", "회사 점심 뭐 먹지 테스트")

export default function LunchDeciderQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
