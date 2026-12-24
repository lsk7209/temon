import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-mood", "아침 기분 관리 테스트")

export default function MorningMoodResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
