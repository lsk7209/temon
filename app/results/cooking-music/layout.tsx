import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-music", "요리할 때 음악 스타일 테스트")

export default function CookingMusicResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
