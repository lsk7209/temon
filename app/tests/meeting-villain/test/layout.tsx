import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meeting-villain", "회의 빌런 테스트")

export default function MeetingVillainQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
