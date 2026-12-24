import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-delivery-app", "배달 앱 사용 스타일 테스트")

export default function FoodDeliveryAppResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
