import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-balance", "식사 균형 테스트")

export default function MealBalanceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
