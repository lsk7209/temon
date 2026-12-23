import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("mirror-habit", "거울 보는 습관 테스트")

export default function MirrorHabitQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
