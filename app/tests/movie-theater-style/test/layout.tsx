import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("movie-theater-style", "영화관 관람 스타일 테스트")

export default function MovieTheaterStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
