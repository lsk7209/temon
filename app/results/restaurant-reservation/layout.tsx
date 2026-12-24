import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("restaurant-reservation", "식당 예약 스타일 테스트")

export default function RestaurantReservationResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
