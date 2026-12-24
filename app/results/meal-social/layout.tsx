import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-social", "식사 사회성 테스트")

export default function MealSocialResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
