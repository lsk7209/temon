import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-shared", "공동 요리 스타일 테스트")

export default function CookingSharedQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
