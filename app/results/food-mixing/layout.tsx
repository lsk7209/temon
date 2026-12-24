import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-mixing", "음식 섞어 먹기 스타일 테스트")

export default function FoodMixingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
