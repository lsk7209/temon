import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("sock-wearing", "양말 신는 스타일 테스트")

export default function SockWearingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
