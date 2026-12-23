import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("kdrama-mbti", "K-드라마 클리셰 테스트")

export default function KdramaMbtiQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
