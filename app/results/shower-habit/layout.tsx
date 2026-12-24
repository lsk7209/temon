import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("shower-habit", "샤워 습관 테스트")

export default function ShowerHabitResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
