import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-texture", "음식 질감 선호도 테스트")

export default function FoodTextureResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
