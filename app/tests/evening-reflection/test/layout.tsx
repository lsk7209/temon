import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-reflection", "저녁 하루 돌아보기 테스트")

export default function EveningReflectionQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
