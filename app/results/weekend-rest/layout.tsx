import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("weekend-rest", "주말 충전 방식 테스트")

export default function WeekendRestResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
