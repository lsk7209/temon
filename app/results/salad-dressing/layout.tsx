import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("salad-dressing", "샐러드 드레싱 선택 테스트")

export default function SaladDressingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
