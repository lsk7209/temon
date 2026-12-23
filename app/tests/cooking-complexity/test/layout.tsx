import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-complexity", "요리 복잡도 선호도 테스트")

export default function CookingComplexityQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
