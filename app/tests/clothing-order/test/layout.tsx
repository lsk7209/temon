import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("clothing-order", "옷 입는 순서 테스트")

export default function ClothingOrderQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
