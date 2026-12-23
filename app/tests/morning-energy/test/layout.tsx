import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-energy", "아침 에너지 관리 테스트")

export default function MorningEnergyQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
