import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-routine", "퇴근 후 루틴 테스트")

export default function EveningRoutineResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
