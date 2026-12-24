import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("lunchbox-style", "도시락 싸는 스타일 테스트")

export default function LunchboxStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
