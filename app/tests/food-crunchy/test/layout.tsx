import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-crunchy", "아삭함 선호도 테스트")

export default function FoodCrunchyQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
