import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("gift-choosing", "선물 고르는 스타일 테스트")

export default function GiftChoosingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
