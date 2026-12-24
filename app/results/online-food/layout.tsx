import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("online-food", "온라인 음식 주문 스타일 테스트")

export default function OnlineFoodResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
