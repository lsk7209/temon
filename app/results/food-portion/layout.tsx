import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-portion", "음식 양 선호도 테스트")

export default function FoodPortionResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
