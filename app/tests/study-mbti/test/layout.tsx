import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("study-mbti", "공부 MBTI 테스트")

export default function StudyMbtiQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
