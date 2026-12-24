import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("convenience-snack", "편의점 간식 루틴 테스트")

export default function ConvenienceSnackResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
