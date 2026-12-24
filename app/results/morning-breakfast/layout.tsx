import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-breakfast", "아침 식사 스타일 테스트")

export default function MorningBreakfastResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
