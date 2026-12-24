import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-entertainment", "저녁 오락 선택 테스트")

export default function EveningEntertainmentResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
