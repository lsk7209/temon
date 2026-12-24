import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-create", "레시피 창조 스타일 테스트")

export default function CookingCreateResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
