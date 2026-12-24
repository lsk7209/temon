import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-photography", "음식 사진 스타일 테스트")

export default function FoodPhotographyResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
