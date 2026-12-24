import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-delivery", "배달 음식 스타일 테스트")

export default function FoodDeliveryResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
