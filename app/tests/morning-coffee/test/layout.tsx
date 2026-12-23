import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-coffee", "아침 커피 마시는 방식 테스트")

export default function MorningCoffeeQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
