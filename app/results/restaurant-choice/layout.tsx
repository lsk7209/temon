import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("restaurant-choice", "식당 선택 스타일 테스트")

export default function RestaurantChoiceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
