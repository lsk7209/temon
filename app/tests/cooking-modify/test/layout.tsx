import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-modify", "레시피 수정 스타일 테스트")

export default function CookingModifyQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
