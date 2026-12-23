import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("kdrama-character", "K-드라마 인물 매칭 테스트")

export default function KdramaCharacterQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
