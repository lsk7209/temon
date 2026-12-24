import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-sharing", "음식 공유 스타일 테스트")

export default function MealSharingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
