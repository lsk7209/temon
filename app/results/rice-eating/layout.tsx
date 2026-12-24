import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("rice-eating", "밥 먹는 스타일 테스트")

export default function RiceEatingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
