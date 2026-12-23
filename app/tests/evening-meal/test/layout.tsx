import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-meal", "저녁 식사 스타일 테스트")

export default function EveningMealQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
