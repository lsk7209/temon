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
import { Smartphone } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "쿠폰, 새 가게, 주문 취소 앞에서의 선택으로 보는 배달 앱 사용 스타일 16유형"
// Full description for Google/AI
const fullDescription = "배달 앱 사용 스타일 테스트는 배달 앱을 얼마나 자주 켜는지, 할인 쿠폰과 새 가게를 발견했을 때, 주문을 취소하고 싶을 때 어떻게 하는지를 봅니다. 12문항으로 배달 앱을 쓰는 방식에서 드러나는 16가지 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "food-delivery-app",
  title: "배달 앱 사용 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "배달 앱 사용 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/food-delivery-app",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("배달 앱 사용 스타일 테스트"),
]

export default function FoodDeliveryAppPage() {
  const schemas = generateQuizSchemas({
    quizId: "food-delivery-app",
    title: "배달 앱 사용 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "배달 앱 사용 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/food-delivery-app",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="food-delivery-app-quiz-schema" data={schemas.quiz} />
      <JsonLd id="food-delivery-app-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="food-delivery-app-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-400 flex items-center justify-center shadow-lg">
                <Smartphone className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
                📱 배달 앱 사용 스타일 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                배달 앱 사용 스타일로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-cyan-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-teal-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-emerald-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-600 hover:via-teal-600 hover:to-emerald-600 text-white text-lg px-8 py-6">
                <Link href="/tests/food-delivery-app/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                배달 앱 사용 스타일과 사용 방식을 선택하는 패턴, 배달 앱을 즐기는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                배달 앱 사용 스타일은 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="food-delivery-app" />

          <AnswerEngineSection quizTitle="Food Delivery App Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Food Delivery App Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="food-delivery-app" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="배달 앱 사용 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
