import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-follow", "레시피 따르기 스타일 테스트")

export default function CookingFollowQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
