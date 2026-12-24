import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("restaurant-service", "서비스 선호도 테스트")

export default function RestaurantServiceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
