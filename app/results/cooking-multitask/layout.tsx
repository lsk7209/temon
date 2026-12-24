import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-multitask", "멀티태스킹 테스트")

export default function CookingMultitaskResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
