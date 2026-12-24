import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-complexity", "요리 복잡도 선호도 테스트")

export default function CookingComplexityResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
