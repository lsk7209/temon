import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-music", "요리할 때 음악 스타일 테스트")

export default function CookingMusicQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
