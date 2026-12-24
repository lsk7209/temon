import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("kakao-reply-style", "카톡 답장 스타일 테스트")

export default function KakaoReplyStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
