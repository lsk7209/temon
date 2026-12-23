import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meal-sharing", "음식 공유 스타일 테스트")

export default function MealSharingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
