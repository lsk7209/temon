import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("morning-alarm", "아침 알람 대하는 방식 테스트")

export default function MorningAlarmResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
