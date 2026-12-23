import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-new", "신상품 시도 스타일 테스트")

export default function FoodNewQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
