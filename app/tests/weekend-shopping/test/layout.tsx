import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("weekend-shopping", "주말 쇼핑 스타일 테스트")

export default function WeekendShoppingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
