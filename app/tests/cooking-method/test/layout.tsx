import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-method", "조리 방법 선호도 테스트")

export default function CookingMethodQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
