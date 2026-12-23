import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-snack", "저녁 간식 선택 테스트")

export default function EveningSnackQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
