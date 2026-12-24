import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-color-preference", "음식 색상 선호도 테스트")

export default function FoodColorPreferenceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
