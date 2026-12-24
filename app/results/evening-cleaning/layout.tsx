import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-cleaning", "저녁 정리 습관 테스트")

export default function EveningCleaningResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
