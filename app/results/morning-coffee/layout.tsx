import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-coffee", "아침 커피 마시는 방식 테스트")

export default function MorningCoffeeResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
