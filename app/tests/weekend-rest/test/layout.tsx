import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("weekend-rest", "주말 충전 방식 테스트")

export default function WeekendRestQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
