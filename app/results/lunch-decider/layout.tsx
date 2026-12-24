import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("lunch-decider", "회사 점심 뭐 먹지 테스트")

export default function LunchDeciderResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
