import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-backup", "폰 백업 습관 테스트")

export default function PhoneBackupQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
