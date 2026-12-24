import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("youtube-habit", "유튜브 시청 습관 테스트")

export default function YoutubeHabitResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
