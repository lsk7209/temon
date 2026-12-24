import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-crispy", "바삭함 선호도 테스트")

export default function FoodCrispyResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
