import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("restaurant-ambiance", "분위기 선호도 테스트")

export default function RestaurantAmbianceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
