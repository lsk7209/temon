import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cvs-combo", "편의점 조합 스타일 테스트")

export default function CvsComboQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
