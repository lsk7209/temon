import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-storage", "음식 보관 스타일 테스트")

export default function FoodStorageResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
