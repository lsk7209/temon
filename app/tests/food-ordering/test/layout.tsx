import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-ordering", "주문 방식 테스트")

export default function FoodOrderingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
