import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("shopping-style", "쇼핑 스타일 성격 테스트")

export default function ShoppingStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
