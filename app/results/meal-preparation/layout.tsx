import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-preparation", "식사 준비 스타일 테스트")

export default function MealPreparationResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
