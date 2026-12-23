import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("dessert-style", "디저트 취향 성격 테스트")

export default function DessertStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
