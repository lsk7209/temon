import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-phone", "아침 핸드폰 체크 테스트")

export default function MorningPhoneResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
