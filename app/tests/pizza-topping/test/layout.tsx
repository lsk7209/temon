import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("pizza-topping", "피자 토핑 선택 테스트")

export default function PizzaToppingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
