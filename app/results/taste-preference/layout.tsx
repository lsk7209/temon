import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("taste-preference", "맛 선호도 테스트")

export default function TastePreferenceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
