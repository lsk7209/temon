import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-follow", "레시피 따르기 스타일 테스트")

export default function CookingFollowResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
