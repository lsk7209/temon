import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("jachui", "자취 밥상 스타일 테스트")

export default function JachuiResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
