import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("music-taste", "음악 취향 성격 테스트")

export default function MusicTasteResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
