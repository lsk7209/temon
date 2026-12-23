import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("restaurant-price", "가격대 선호도 테스트")

export default function RestaurantPriceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
