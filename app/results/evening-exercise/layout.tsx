import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("evening-exercise", "저녁 운동 습관 테스트")

export default function EveningExerciseResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
