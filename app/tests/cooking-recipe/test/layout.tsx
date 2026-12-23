import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("cooking-recipe", "레시피 사용 스타일 테스트")

export default function CookingRecipeQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
