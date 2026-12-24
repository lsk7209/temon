import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("meal-etiquette", "식사 예절 스타일 테스트")

export default function MealEtiquetteResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
