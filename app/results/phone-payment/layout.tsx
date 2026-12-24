import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-payment", "모바일 결제 스타일 테스트")

export default function PhonePaymentResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
