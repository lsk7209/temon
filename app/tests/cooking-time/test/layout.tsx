import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-time", "조리 시간 선호도 테스트")

export default function CookingTimeQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
