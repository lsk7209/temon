import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("karaoke-song", "노래방 곡 선택 테스트")

export default function KaraokeSongQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
