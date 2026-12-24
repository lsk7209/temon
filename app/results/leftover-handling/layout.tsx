import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("leftover-handling", "남은 음식 처리 테스트")

export default function LeftoverHandlingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
