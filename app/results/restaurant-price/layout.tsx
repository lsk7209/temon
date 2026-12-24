import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("restaurant-price", "가격대 선호도 테스트")

export default function RestaurantPriceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
