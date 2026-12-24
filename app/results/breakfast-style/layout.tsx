import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("breakfast-style", "아침식사 스타일 테스트")

export default function BreakfastStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
