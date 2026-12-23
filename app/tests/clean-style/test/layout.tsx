import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("clean-style", "방청소 성격 테스트")

export default function CleanStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
