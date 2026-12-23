import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cake-cutting", "케이크 자르는 스타일 테스트")

export default function CakeCuttingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
