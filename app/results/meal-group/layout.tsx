import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-group", "단체 식사 스타일 테스트")

export default function MealGroupResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
