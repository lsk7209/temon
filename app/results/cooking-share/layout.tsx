import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-share", "요리 공유 스타일 테스트")

export default function CookingShareResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
