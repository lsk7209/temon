import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-presentation", "플레이팅 스타일 테스트")

export default function CookingPresentationQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
