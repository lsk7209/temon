import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-spiciness", "매운맛 테스트")

export default function FoodSpicinessResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
