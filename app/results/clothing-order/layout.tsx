import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("clothing-order", "옷 입는 순서 테스트")

export default function ClothingOrderResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
