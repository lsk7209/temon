import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-timing", "요리 타이밍 스타일 테스트")

export default function CookingTimingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
