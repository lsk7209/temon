import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("music-taste", "음악 취향 성격 테스트")

export default function MusicTasteQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
