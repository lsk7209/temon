import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("chicken-vs-jjimdak", "찜닭 vs 치킨 선택 테스트")

export default function ChickenVsJjimdakQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
