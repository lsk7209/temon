import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-cleanup", "요리 후 정리 스타일 테스트")

export default function CookingCleanupQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
