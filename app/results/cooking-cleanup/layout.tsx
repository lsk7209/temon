import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-cleanup", "요리 후 정리 스타일 테스트")

export default function CookingCleanupResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
