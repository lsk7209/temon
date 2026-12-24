import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-meal", "저녁 식사 스타일 테스트")

export default function EveningMealResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
