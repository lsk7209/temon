import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-work", "저녁 업무 처리 테스트")

export default function EveningWorkResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
