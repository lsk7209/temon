import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-storage", "음식 보관 스타일 테스트")

export default function FoodStorageQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
