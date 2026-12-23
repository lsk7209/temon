import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("alarm-habit", "알람 습관 MBTI 테스트")

export default function AlarmHabitQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
