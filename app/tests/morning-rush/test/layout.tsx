import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-rush", "아침 바쁠 때 대처 테스트")

export default function MorningRushQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
