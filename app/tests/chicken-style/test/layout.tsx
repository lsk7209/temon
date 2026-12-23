import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("chicken-style", "치킨 주문 스타일 테스트")

export default function ChickenStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
