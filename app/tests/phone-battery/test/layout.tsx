import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-battery", "배터리 관리 테스트")

export default function PhoneBatteryQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
