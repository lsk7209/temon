import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("store-choice", "매장 선택 스타일 테스트")

export default function StoreChoiceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
