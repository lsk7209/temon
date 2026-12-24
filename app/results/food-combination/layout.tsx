import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-combination", "음식 조합 스타일 테스트")

export default function FoodCombinationResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
