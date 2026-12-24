import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("restaurant-menu", "메뉴 선택 스타일 테스트")

export default function RestaurantMenuResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
