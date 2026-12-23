import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-alarm", "아침 알람 대하는 방식 테스트")

export default function MorningAlarmQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
