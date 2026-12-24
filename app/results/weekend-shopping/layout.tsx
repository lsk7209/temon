import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("weekend-shopping", "주말 쇼핑 스타일 테스트")

export default function WeekendShoppingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
