import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-commute", "출근길 습관 테스트")

export default function MorningCommuteResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
