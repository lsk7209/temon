import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("cooking-experiment", "요리 실험 스타일 테스트")

export default function CookingExperimentResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
