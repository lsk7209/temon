import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-umami", "감칠맛 선호도 테스트")

export default function FoodUmamiQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
