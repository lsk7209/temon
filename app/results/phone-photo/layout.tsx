import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateResultRouteMetadata("phone-photo", "사진 찍는 습관 테스트")

export default function PhonePhotoResultLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
