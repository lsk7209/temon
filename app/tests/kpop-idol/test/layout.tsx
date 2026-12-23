import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("kpop-idol", "아이돌 포지션 테스트")

export default function KpopIdolQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
