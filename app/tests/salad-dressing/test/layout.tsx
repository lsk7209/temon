import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("salad-dressing", "샐러드 드레싱 선택 테스트")

export default function SaladDressingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
