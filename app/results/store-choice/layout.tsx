import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("store-choice", "매장 선택 스타일 테스트")

export default function StoreChoiceResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
