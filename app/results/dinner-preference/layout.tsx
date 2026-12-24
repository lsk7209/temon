import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("dinner-preference", "저녁 식사 선호도 테스트")

export default function DinnerPreferenceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
