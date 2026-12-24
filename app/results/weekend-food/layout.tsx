import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("weekend-food", "주말 음식 선택 테스트")

export default function WeekendFoodResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
