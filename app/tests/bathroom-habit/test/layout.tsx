import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("bathroom-habit", "화장실 사용 습관 테스트")

export default function BathroomHabitQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
