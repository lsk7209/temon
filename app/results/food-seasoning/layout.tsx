import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-seasoning", "양념 선택 습관 테스트")

export default function FoodSeasoningResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
