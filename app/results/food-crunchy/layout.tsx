import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-crunchy", "아삭함 선호도 테스트")

export default function FoodCrunchyResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
