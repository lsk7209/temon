import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("weekend-travel", "주말 여행 스타일 테스트")

export default function WeekendTravelQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
