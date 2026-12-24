import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-notification", "알림 대하는 방식 테스트")

export default function PhoneNotificationResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
