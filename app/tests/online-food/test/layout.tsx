import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("online-food", "온라인 음식 주문 스타일 테스트")

export default function OnlineFoodQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
