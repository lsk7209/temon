import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-wind-down", "저녁 휴식 방식 테스트")

export default function EveningWindDownResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
