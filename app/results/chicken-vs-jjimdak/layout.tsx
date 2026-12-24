import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("chicken-vs-jjimdak", "찜닭 vs 치킨 선택 테스트")

export default function ChickenVsJjimdakResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
