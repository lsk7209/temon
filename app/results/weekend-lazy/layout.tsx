import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("weekend-lazy", "주말 게으름 피우기 테스트")

export default function WeekendLazyResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
