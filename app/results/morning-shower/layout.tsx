import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-shower", "아침 샤워 습관 테스트")

export default function MorningShowerResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
