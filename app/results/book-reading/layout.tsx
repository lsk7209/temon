import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("book-reading", "책 읽는 습관 테스트")

export default function BookReadingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
