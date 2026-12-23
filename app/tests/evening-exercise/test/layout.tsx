import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-exercise", "저녁 운동 습관 테스트")

export default function EveningExerciseQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
