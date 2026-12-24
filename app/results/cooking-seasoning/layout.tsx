import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-seasoning", "양념 사용 스타일 테스트")

export default function CookingSeasoningResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
