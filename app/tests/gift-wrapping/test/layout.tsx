import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("gift-wrapping", "포장지 뜯는 스타일 테스트")

export default function GiftWrappingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
