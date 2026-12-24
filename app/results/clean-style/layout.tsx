import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("clean-style", "방청소 성격 테스트")

export default function CleanStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
