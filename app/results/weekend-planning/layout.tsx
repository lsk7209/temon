import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("weekend-planning", "주말 계획 세우기 테스트")

export default function WeekendPlanningResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
