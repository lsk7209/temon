import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-seasoning", "양념 사용 스타일 테스트")

export default function CookingSeasoningQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
