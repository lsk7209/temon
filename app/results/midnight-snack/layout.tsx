import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("midnight-snack", "야식 선호도 테스트")

export default function MidnightSnackResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
