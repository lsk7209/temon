import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("soup-vs-bibim", "국물 vs 비빔 스타일 테스트")

export default function SoupVsBibimResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
