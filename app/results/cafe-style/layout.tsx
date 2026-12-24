import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cafe-style", "카페 스타일 성격 테스트")

export default function CafeStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
