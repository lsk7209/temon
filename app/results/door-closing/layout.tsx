import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("door-closing", "문 닫는 스타일 테스트")

export default function DoorClosingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
