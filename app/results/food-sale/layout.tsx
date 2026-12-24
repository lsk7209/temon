import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-sale", "할인 상품 선택 스타일 테스트")

export default function FoodSaleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
