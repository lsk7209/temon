import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("snack-time", "간식 시간대 테스트")

export default function SnackTimeResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
