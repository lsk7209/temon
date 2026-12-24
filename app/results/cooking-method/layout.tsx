import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-method", "조리 방법 선호도 테스트")

export default function CookingMethodResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
