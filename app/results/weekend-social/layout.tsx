import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("weekend-social", "주말 모임 스타일 테스트")

export default function WeekendSocialResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
