import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("love-reaction", "연애 상황 반응 테스트")

export default function LoveReactionQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
