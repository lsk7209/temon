import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("morning-phone", "아침 핸드폰 체크 테스트")

export default function MorningPhoneQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
