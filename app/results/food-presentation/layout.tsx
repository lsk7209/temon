import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-presentation", "음식 플레이팅 선호도 테스트")

export default function FoodPresentationResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
