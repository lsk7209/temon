import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("love-texting-style", "연애 연락 텐션 테스트")

export default function LoveTextingStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
