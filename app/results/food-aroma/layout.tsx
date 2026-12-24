import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-aroma", "음식 향 선호도 테스트")

export default function FoodAromaResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
