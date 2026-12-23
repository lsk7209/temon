import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-app-organization", "앱 정리 방식 테스트")

export default function PhoneAppOrganizationQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
