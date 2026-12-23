import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("restaurant-choice", "식당 선택 스타일 테스트")

export default function RestaurantChoiceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
