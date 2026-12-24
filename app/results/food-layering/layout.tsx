import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-layering", "음식 층별 먹기 스타일 테스트")

export default function FoodLayeringResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
