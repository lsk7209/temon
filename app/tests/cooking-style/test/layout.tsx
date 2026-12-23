import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-style", "요리 스타일 테스트")

export default function CookingStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
