import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-battery", "배터리 관리 테스트")

export default function PhoneBatteryResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
