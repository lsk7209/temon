import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-app-organization", "앱 정리 방식 테스트")

export default function PhoneAppOrganizationResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
