import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-outfit", "아침 옷 고르기 테스트")

export default function MorningOutfitResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
