import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-chewy", "쫄깃함 선호도 테스트")

export default function FoodChewyQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
