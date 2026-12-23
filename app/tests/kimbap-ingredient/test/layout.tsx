import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("kimbap-ingredient", "김밥 재료 선택 테스트")

export default function KimbapIngredientQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
