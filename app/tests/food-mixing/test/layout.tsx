import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-mixing", "음식 섞어 먹기 스타일 테스트")

export default function FoodMixingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
