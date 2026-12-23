import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("grocery-shopping", "장보기 스타일 테스트")

export default function GroceryShoppingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
