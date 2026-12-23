import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("soup-eating", "국물 먹는 스타일 테스트")

export default function SoupEatingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
