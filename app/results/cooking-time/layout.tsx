import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-time", "조리 시간 선호도 테스트")

export default function CookingTimeResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
