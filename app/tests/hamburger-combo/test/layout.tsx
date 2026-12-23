import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("hamburger-combo", "햄버거 조합 스타일 테스트")

export default function HamburgerComboQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
