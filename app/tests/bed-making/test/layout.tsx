import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("bed-making", "침대 정리 스타일 테스트")

export default function BedMakingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
