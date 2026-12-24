import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-rush", "아침 바쁠 때 대처 테스트")

export default function MorningRushResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
