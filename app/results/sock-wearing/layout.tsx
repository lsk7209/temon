import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("sock-wearing", "양말 신는 스타일 테스트")

export default function SockWearingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
