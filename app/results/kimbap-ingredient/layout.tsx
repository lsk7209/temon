import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("kimbap-ingredient", "김밥 재료 선택 테스트")

export default function KimbapIngredientResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
