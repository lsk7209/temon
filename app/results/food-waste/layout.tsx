import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-waste", "음식 낭비 대처 테스트")

export default function FoodWasteResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
