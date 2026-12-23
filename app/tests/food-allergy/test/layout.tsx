import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-allergy", "알레르기 대처 스타일 테스트")

export default function FoodAllergyQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
