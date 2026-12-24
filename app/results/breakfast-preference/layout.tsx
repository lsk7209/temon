import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("breakfast-preference", "아침 식사 선호도 테스트")

export default function BreakfastPreferenceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
