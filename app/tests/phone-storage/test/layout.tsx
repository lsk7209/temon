import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-storage", "저장공간 관리 테스트")

export default function PhoneStorageQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
