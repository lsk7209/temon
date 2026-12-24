import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-reflection", "저녁 하루 돌아보기 테스트")

export default function EveningReflectionResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
