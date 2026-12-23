import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-scooping", "떠 먹기 스타일 테스트")

export default function FoodScoopingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
