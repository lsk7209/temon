import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("mirror-habit", "거울 보는 습관 테스트")

export default function MirrorHabitResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
