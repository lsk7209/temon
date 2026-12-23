import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-delivery", "배달 음식 스타일 테스트")

export default function FoodDeliveryQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
