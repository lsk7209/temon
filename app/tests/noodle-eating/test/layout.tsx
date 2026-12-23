import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("noodle-eating", "면 먹는 스타일 테스트")

export default function NoodleEatingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
