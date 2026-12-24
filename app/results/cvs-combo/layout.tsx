import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cvs-combo", "편의점 조합 스타일 테스트")

export default function CvsComboResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
