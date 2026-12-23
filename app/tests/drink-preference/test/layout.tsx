import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("drink-preference", "음료 선택 스타일 테스트")

export default function DrinkPreferenceQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
