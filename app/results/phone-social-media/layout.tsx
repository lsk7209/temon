import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-social-media", "SNS 사용 습관 테스트")

export default function PhoneSocialMediaResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
