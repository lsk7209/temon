import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("restaurant-service", "서비스 선호도 테스트")

export default function RestaurantServiceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
