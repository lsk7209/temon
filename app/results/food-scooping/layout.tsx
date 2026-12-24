import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-scooping", "떠 먹기 스타일 테스트")

export default function FoodScoopingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
