import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("chair-sitting", "의자 앉는 스타일 테스트")

export default function ChairSittingQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
