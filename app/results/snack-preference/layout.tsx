import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("snack-preference", "간식 선호도 테스트")

export default function SnackPreferenceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
