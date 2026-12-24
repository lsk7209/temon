import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-budget", "음식 예산 관리 스타일 테스트")

export default function FoodBudgetResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
