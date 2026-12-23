import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-experiment", "요리 실험 스타일 테스트")

export default function CookingExperimentQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
