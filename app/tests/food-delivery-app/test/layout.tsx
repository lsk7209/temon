import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("food-delivery-app", "배달 앱 사용 스타일 테스트")

export default function FoodDeliveryAppQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
