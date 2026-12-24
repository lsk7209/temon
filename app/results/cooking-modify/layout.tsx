import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-modify", "레시피 수정 스타일 테스트")

export default function CookingModifyResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
