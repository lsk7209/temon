import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("ntrp-test", "NTRP 테스트")

export default function NtrpTestQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
