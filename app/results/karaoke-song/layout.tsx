import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("karaoke-song", "노래방 곡 선택 테스트")

export default function KaraokeSongResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
