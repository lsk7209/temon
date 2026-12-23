import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("subway-vs-bus", "지하철 vs 버스 선택 테스트")

export default function SubwayVsBusQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
