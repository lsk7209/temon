import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("evening-social", "저녁 약속 대하는 방식 테스트")

export default function EveningSocialQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
