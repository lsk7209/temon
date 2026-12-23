import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("kakao-reply-style", "카톡 답장 스타일 테스트")

export default function KakaoReplyStyleQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
