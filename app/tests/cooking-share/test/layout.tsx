import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-share", "요리 공유 스타일 테스트")

export default function CookingShareQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
