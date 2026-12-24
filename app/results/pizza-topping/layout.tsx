import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("pizza-topping", "피자 토핑 선택 테스트")

export default function PizzaToppingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
