import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-storage", "저장공간 관리 테스트")

export default function PhoneStorageResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
