import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cstore-routine", "편의점 루틴 테스트")

export default function CstoreRoutineResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
