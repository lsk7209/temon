import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("snowwhite-mbti", "백설공주 에겐테토 테스트")

export default function SnowwhiteMbtiQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
