import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-garnishing-style", "음식 장식 선호도 테스트")

export default function FoodGarnishingStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
