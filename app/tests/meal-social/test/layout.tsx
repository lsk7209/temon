import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-social", "식사 사회성 테스트")

export default function MealSocialQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
