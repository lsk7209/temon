import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("instagram-story", "인스타그램 스토리 스타일 테스트")

export default function InstagramStoryResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
