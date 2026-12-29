import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-garnishing", "요리 마무리 장식 테스트")

export default function CookingGarnishingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
