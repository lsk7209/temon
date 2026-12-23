import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("taste-preference", "맛 선호도 테스트")

export default function TastePreferenceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
