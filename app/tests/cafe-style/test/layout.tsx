import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cafe-style", "카페 스타일 성격 테스트")

export default function CafeStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
