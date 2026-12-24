import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-social", "저녁 약속 대하는 방식 테스트")

export default function EveningSocialResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
