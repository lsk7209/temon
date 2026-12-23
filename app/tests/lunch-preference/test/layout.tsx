import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("lunch-preference", "점심 식사 선호도 테스트")

export default function LunchPreferenceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
