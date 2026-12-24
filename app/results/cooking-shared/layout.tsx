import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-shared", "공동 요리 스타일 테스트")

export default function CookingSharedResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
