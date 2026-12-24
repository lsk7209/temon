import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-pacing", "식사 속도 테스트")

export default function MealPacingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
