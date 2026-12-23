import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-outfit", "아침 옷 고르기 테스트")

export default function MorningOutfitQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
