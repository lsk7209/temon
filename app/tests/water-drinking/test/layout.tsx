import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("water-drinking", "물 마시는 습관 테스트")

export default function WaterDrinkingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
