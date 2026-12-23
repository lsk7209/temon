import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("book-reading", "책 읽는 습관 테스트")

export default function BookReadingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
