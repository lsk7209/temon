import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-improvise", "즉흥 요리 스타일 테스트")

export default function CookingImproviseQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
