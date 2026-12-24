import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-temperature-preference", "음식 온도 세밀 선호도 테스트")

export default function FoodTemperaturePreferenceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
