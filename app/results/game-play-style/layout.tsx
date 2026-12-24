import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("game-play-style", "게임 플레이 스타일 테스트")

export default function GamePlayStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
