import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("soup-eating", "국물 먹는 스타일 테스트")

export default function SoupEatingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
