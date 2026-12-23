import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-search", "검색 습관 테스트")

export default function PhoneSearchQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
