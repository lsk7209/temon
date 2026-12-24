import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-dipping", "찍어 먹기 스타일 테스트")

export default function FoodDippingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
