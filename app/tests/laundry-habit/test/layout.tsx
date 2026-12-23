import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("laundry-habit", "세탁 습관 테스트")

export default function LaundryHabitQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
