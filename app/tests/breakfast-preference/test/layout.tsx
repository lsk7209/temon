import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("breakfast-preference", "아침 식사 선호도 테스트")

export default function BreakfastPreferenceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
