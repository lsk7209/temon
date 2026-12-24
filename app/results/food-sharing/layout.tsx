import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-sharing", "음식 나눔 스타일 테스트")

export default function FoodSharingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
