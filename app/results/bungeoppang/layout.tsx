import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("bungeoppang", "붕어빵 취향 테스트")

export default function BungeoppangResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
