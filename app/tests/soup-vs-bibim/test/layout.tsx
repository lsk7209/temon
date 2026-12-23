import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("soup-vs-bibim", "국물 vs 비빔 스타일 테스트")

export default function SoupVsBibimQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
