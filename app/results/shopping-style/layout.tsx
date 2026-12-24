import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("shopping-style", "쇼핑 스타일 성격 테스트")

export default function ShoppingStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
