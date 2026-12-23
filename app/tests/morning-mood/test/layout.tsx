import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-mood", "아침 기분 관리 테스트")

export default function MorningMoodQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
