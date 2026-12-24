import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-energy", "아침 에너지 관리 테스트")

export default function MorningEnergyResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
