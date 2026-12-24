import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("restaurant-ambiance", "분위기 선호도 테스트")

export default function RestaurantAmbianceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
