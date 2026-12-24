import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-message", "메시지 답장 스타일 테스트")

export default function PhoneMessageResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
