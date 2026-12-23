import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("shower-habit", "샤워 습관 테스트")

export default function ShowerHabitQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
