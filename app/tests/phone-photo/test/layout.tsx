import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-photo", "사진 찍는 습관 테스트")

export default function PhonePhotoQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
