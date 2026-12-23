import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-wind-down", "저녁 휴식 방식 테스트")

export default function EveningWindDownQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
