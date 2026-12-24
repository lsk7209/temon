import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("ott-habits", "OTT 시청 습관 테스트")

export default function OttHabitsResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
