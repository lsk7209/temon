import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("gift-choosing", "선물 고르는 스타일 테스트")

export default function GiftChoosingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
