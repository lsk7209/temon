import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-garnishing", "플레이팅 스타일 테스트")

export default function CookingGarnishingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
