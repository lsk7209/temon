import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("stew-vs-soup", "찌개 vs 국물 스타일 테스트")

export default function StewVsSoupQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
