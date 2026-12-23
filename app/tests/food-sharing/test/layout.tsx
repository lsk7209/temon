import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-sharing", "음식 나눔 스타일 테스트")

export default function FoodSharingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
