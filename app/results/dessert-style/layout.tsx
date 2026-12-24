import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("dessert-style", "디저트 취향 성격 테스트")

export default function DessertStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
