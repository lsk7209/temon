import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("youtube-habit", "유튜브 시청 습관 테스트")

export default function YoutubeHabitQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
