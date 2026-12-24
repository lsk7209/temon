import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-frequency", "식사 빈도 테스트")

export default function MealFrequencyResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
