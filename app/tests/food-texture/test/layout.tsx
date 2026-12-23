import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-texture", "음식 질감 선호도 테스트")

export default function FoodTextureQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
