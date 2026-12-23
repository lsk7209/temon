import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("meat-grilling", "고기 굽는 스타일 테스트")

export default function MeatGrillingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
