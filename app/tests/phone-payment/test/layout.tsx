import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-payment", "모바일 결제 스타일 테스트")

export default function PhonePaymentQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
