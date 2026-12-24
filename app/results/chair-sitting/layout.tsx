import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("chair-sitting", "의자 앉는 스타일 테스트")

export default function ChairSittingResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
