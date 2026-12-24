import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-garnishing", "음식 장식 스타일 테스트")

export default function CookingGarnishingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
