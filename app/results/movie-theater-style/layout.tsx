import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("movie-theater-style", "영화관 관람 스타일 테스트")

export default function MovieTheaterStyleResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
