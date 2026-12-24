import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("travel-style", "여행 짐 스타일 테스트")

export default function TravelStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
