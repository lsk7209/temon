import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-reheating", "음식 재가열 스타일 테스트")

export default function FoodReheatingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
