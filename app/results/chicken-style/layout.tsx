import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("chicken-style", "치킨 주문 스타일 테스트")

export default function ChickenStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
