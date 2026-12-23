import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-measurement", "계량 스타일 테스트")

export default function CookingMeasurementQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
