import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("bag-organizing", "가방 정리 스타일 테스트")

export default function BagOrganizingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
