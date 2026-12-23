import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import { FAQSection } from "@/components/faq-section"
import { AnswerEngineSection } from "@/components/answer-engine-section"
import { AutoGscLandingBoost } from "@/components/gsc-auto-landing-boost"
import { LandingConversionSection } from "@/components/landing-conversion-section"
import { RelatedTestsSection } from "@/components/related-tests-section"
import { generateQuizMetadata, generateQuizSchemas } from "@/lib/quiz-seo-utils"
import { getTopicQuizFAQs } from "@/lib/quiz-topic-copy"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "미리 예약할지 그냥 갈지, 꽉 찼을 때의 대처로 보는 식당 예약 스타일 16유형"
// Full description for Google/AI
const fullDescription = "식당 예약 스타일 테스트는 식당을 미리 예약하는지 그냥 가는지, 예약이 꽉 찼을 때와 취소해야 할 때, 예약한 식당이 기대와 다를 때의 반응을 봅니다. 12문항으로 외식 약속을 준비하는 16가지 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "restaurant-reservation",
  title: "식당 예약 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "식당 예약 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/restaurant-reservation",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("식당 예약 스타일 테스트"),
]

export default function RestaurantReservationPage() {
  const schemas = generateQuizSchemas({
    quizId: "restaurant-reservation",
    title: "식당 예약 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "식당 예약 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/restaurant-reservation",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="restaurant-reservation-quiz-schema" data={schemas.quiz} />
      <JsonLd id="restaurant-reservation-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="restaurant-reservation-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-400 via-rose-400 to-pink-400 flex items-center justify-center shadow-lg">
                <Calendar className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 bg-clip-text text-transparent">
                📅 식당 예약 스타일 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                식당 예약 스타일로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-red-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-rose-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-pink-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 hover:from-red-600 hover:via-rose-600 hover:to-pink-600 text-white text-lg px-8 py-6">
                <Link href="/tests/restaurant-reservation/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                식당 예약 스타일과 예약 방식을 선택하는 패턴, 식당 예약을 즐기는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                식당 예약 스타일은 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="restaurant-reservation" />

          <AnswerEngineSection quizTitle="Restaurant Reservation Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Restaurant Reservation Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="restaurant-reservation" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="식당 예약 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
