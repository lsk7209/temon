import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-multitask", "멀티태스킹 테스트")

export default function CookingMultitaskQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
