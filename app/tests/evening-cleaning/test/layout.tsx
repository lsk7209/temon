import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-cleaning", "저녁 정리 습관 테스트")

export default function EveningCleaningQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
