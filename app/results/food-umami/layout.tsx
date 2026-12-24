import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-umami", "감칠맛 선호도 테스트")

export default function FoodUmamiResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
