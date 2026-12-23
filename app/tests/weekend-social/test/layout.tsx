import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("weekend-social", "주말 모임 스타일 테스트")

export default function WeekendSocialQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
