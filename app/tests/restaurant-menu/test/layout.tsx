import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("restaurant-menu", "메뉴 선택 스타일 테스트")

export default function RestaurantMenuQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
