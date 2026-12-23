import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-routine", "퇴근 후 루틴 테스트")

export default function EveningRoutineQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
