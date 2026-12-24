import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-label", "식품 라벨 확인 스타일 테스트")

export default function FoodLabelResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
