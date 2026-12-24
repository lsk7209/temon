import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("laundry-habit", "세탁 습관 테스트")

export default function LaundryHabitResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
