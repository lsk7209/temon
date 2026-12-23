import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("rice-eating", "밥 먹는 스타일 테스트")

export default function RiceEatingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
