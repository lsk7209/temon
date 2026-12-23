import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-waste", "음식 낭비 대처 테스트")

export default function FoodWasteQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
