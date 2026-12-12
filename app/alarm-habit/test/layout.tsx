import type { Metadata } from "next"
import { generateTestPageMetadata } from "@/lib/quiz-seo-utils"

// Naver-optimized description (under 80 chars)
const shortDescription = "알람 습관 MBTI 진행 중. 8문항으로 나의 유형 확인!"
// Full description for Google/AI
const fullDescription = "알람 습관 MBTI를 진행해보세요! 알람 끄는 습관에 관한 8개의 질문에 답하면 16가지 기상 유형 중 나와 가장 가까운 결과를 알려드려요."

export const metadata: Metadata = generateTestPageMetadata({
  quizId: "alarm-habit",
  quizTitle: "알람 습관 MBTI",
  shortDescription,
  fullDescription,
  keywords: "알람 습관, 기상 패턴, 성격 테스트",
  canonical: "/alarm-habit/test",
})

export default function AlarmHabitTestLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
