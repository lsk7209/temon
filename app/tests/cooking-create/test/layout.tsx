import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-create", "레시피 창조 스타일 테스트")

export default function CookingCreateQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
