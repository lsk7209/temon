import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-snack", "저녁 간식 선택 테스트")

export default function EveningSnackResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
