import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-backup", "폰 백업 습관 테스트")

export default function PhoneBackupResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
