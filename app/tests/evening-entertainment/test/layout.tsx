import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-entertainment", "저녁 오락 선택 테스트")

export default function EveningEntertainmentQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
