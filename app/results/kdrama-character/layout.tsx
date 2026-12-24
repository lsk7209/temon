import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("kdrama-character", "K-드라마 인물 매칭 테스트")

export default function KdramaCharacterResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
