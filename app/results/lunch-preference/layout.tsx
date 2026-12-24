import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("lunch-preference", "점심 식사 선호도 테스트")

export default function LunchPreferenceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
