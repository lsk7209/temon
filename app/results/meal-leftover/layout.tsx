import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-leftover", "남은 음식 처리 스타일 테스트")

export default function MealLeftoverResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
