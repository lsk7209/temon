import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("restaurant-reservation", "식당 예약 스타일 테스트")

export default function RestaurantReservationQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
