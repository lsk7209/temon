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
import { DollarSign } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "비싸지만 평이 좋은 식당 앞에서의 선택으로 보는 외식 가격대 선호도 16유형"
// Full description for Google/AI
const fullDescription = "가격대 선호도 테스트는 메뉴 가격이 예상보다 비쌀 때, 비싸지만 평이 좋은 식당을 두고 고민할 때, 친구들이 비싼 식당을 고를 때의 반응을 봅니다. 12문항으로 외식 가격을 대하는 기준에서 드러나는 16가지 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "restaurant-price",
  title: "가격대 선호도 테스트",
  shortDescription,
  fullDescription,
  keywords: "가격대 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/restaurant-price",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("가격대 선호도 테스트"),
]

export default function RestaurantPricePage() {
  const schemas = generateQuizSchemas({
    quizId: "restaurant-price",
    title: "가격대 선호도 테스트",
    shortDescription,
    fullDescription,
    keywords: "가격대 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/restaurant-price",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="restaurant-price-quiz-schema" data={schemas.quiz} />
      <JsonLd id="restaurant-price-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="restaurant-price-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-400 flex items-center justify-center shadow-lg">
                <DollarSign className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-600 via-amber-600 to-orange-600 bg-clip-text text-transparent">
                💰 가격대 선호도 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                가격대 선호도로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-yellow-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-amber-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-orange-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 hover:from-yellow-600 hover:via-amber-600 hover:to-orange-600 text-white text-lg px-8 py-6">
                <Link href="/tests/restaurant-price/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                가격대 선호도와 선택 방식을 선택하는 패턴, 가격대를 고려하는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                가격대 선호도는 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="restaurant-price" />

          <AnswerEngineSection quizTitle="Restaurant Price Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Restaurant Price Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="restaurant-price" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="가격대 선호도 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
