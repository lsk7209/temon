import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-message", "메시지 답장 스타일 테스트")

export default function PhoneMessageQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
