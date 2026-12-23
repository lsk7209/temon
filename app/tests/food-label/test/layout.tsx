import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-label", "식품 라벨 확인 스타일 테스트")

export default function FoodLabelQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
