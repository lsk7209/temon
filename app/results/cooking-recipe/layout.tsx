import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-recipe", "레시피 사용 스타일 테스트")

export default function CookingRecipeResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
