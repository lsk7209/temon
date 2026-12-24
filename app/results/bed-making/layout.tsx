import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("bed-making", "침대 정리 스타일 테스트")

export default function BedMakingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
