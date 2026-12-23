import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("lunchbox-style", "도시락 싸는 스타일 테스트")

export default function LunchboxStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
