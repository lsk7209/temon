import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("weekend-travel", "주말 여행 스타일 테스트")

export default function WeekendTravelResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
