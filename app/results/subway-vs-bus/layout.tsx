import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("subway-vs-bus", "지하철 vs 버스 선택 테스트")

export default function SubwayVsBusResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
