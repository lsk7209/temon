import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("convenience-snack", "편의점 간식 루틴 테스트")

export default function ConvenienceSnackQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
