import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-spiciness", "매운맛 테스트")

export default function FoodSpicinessQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
