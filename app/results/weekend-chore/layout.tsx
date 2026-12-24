import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("weekend-chore", "주말 집안일 테스트")

export default function WeekendChoreResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
