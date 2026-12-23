import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("travel-style", "여행 짐 스타일 테스트")

export default function TravelStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
