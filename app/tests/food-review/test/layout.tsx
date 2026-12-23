import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-review", "음식 리뷰 작성 스타일 테스트")

export default function FoodReviewQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
