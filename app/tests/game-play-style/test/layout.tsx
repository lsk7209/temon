import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("game-play-style", "게임 플레이 스타일 테스트")

export default function GamePlayStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
