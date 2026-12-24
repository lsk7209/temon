import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-sleep-prep", "잠들기 전 준비 테스트")

export default function EveningSleepPrepResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
