import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("hotel-breakfast", "호텔 조식 공략법 테스트")

export default function HotelBreakfastQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
