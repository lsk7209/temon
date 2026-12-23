import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-notification", "알림 대하는 방식 테스트")

export default function PhoneNotificationQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
