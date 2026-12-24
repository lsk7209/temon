import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("water-drinking", "물 마시는 습관 테스트")

export default function WaterDrinkingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
