import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cake-cutting", "케이크 자르는 스타일 테스트")

export default function CakeCuttingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
