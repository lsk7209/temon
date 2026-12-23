import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("midnight-snack", "야식 선호도 테스트")

export default function MidnightSnackQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
