import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("door-closing", "문 닫는 스타일 테스트")

export default function DoorClosingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
