import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cstore-routine", "편의점 루틴 테스트")

export default function CstoreRoutineQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
