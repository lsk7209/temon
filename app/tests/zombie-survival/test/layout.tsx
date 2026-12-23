import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("zombie-survival", "좀비 아포칼립스 테스트")

export default function ZombieSurvivalQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
