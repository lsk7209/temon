import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("leftover-handling", "남은 음식 처리 테스트")

export default function LeftoverHandlingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
