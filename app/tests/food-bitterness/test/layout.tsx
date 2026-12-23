import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-bitterness", "쓴맛 선호도 테스트")

export default function FoodBitternessQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
