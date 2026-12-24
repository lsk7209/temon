import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-ordering", "주문 방식 테스트")

export default function FoodOrderingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
