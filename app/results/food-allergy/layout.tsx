import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("food-allergy", "알레르기 대처 스타일 테스트")

export default function FoodAllergyResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
