import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("ott-habits", "OTT 시청 습관 테스트")

export default function OttHabitsQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
