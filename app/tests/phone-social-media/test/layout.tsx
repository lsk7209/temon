import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("phone-social-media", "SNS 사용 습관 테스트")

export default function PhoneSocialMediaQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
