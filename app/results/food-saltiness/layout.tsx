import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-saltiness", "짠맛 선호도 테스트")

export default function FoodSaltinessResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
