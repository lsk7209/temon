import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-improvise", "즉흥 요리 스타일 테스트")

export default function CookingImproviseResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
