import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("love-texting-style", "연애 연락 텐션 테스트")

export default function LoveTextingStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
