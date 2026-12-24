import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-timing", "식사 시간대 테스트")

export default function FoodTimingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
