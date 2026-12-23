import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("dinner-preference", "저녁 식사 선호도 테스트")

export default function DinnerPreferenceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
