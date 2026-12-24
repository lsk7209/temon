import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-solo", "혼밥 스타일 테스트")

export default function MealSoloResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
