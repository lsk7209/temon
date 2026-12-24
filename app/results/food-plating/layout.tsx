import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-plating", "음식 접시 배치 스타일 테스트")

export default function FoodPlatingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
