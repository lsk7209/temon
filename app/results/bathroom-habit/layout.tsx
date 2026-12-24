import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("bathroom-habit", "화장실 사용 습관 테스트")

export default function BathroomHabitResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
