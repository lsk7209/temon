import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("ramen-mbti", "라면 테스트")

export default function RamenMbtiQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
