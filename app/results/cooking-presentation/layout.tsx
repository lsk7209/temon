import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-presentation", "플레이팅 스타일 테스트")

export default function CookingPresentationResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
