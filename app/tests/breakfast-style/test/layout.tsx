import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("breakfast-style", "아침식사 스타일 테스트")

export default function BreakfastStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
