import type { Metadata } from "next"
import type { ReactNode } from "react"
import { generateQuestionFlowMetadata } from "@/lib/quiz-seo-utils"

export const metadata: Metadata = generateQuestionFlowMetadata("bungeoppang", "붕어빵 취향 테스트")

export default function BungeoppangQuestionLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
