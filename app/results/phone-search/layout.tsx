import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-search", "검색 습관 테스트")

export default function PhoneSearchResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
