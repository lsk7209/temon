import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-duration", "식사 시간 테스트")

export default function MealDurationResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
