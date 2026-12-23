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
import { Coffee } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "쌉싸름한 맛을 즐기는 정도와 고르는 이유로 보는 쓴맛 선호도 16유형 테스트"
// Full description for Google/AI
const fullDescription = "쓴맛 선호도 테스트는 커피나 쌉싸름한 음식을 즐기는지, 쓴맛이 너무 강할 때 어떻게 하는지, 쓴 음식을 고르는 이유를 봅니다. 12문항으로 쓴맛을 대하는 취향에서 드러나는 16가지 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "food-bitterness",
  title: "쓴맛 선호도 테스트",
  shortDescription,
  fullDescription,
  keywords: "쓴맛 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/food-bitterness",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("쓴맛 선호도 테스트"),
]

export default function FoodBitternessPage() {
  const schemas = generateQuizSchemas({
    quizId: "food-bitterness",
    title: "쓴맛 선호도 테스트",
    shortDescription,
    fullDescription,
    keywords: "쓴맛 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/food-bitterness",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="food-bitterness-quiz-schema" data={schemas.quiz} />
      <JsonLd id="food-bitterness-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="food-bitterness-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-brown-50 to-stone-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-600 to-brown-600 flex items-center justify-center shadow-lg">
                <Coffee className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-700 to-brown-700 bg-clip-text text-transparent">
                ☕ 쓴맛 선호도 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                쓴맛을 좋아하는 정도와 방식으로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-amber-700">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-brown-700">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-stone-700">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-amber-600 to-brown-600 hover:from-amber-700 hover:to-brown-700 text-white text-lg px-8 py-6">
                <Link href="/tests/food-bitterness/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                쓴맛을 좋아하는 정도와 쓴 음식을 선택하는 방식, 쓴맛을 즐기는 패턴을 통해 당신의 성격 유형을 분석합니다. 
                쓴맛에 대한 선호도는 성숙함, 모험심, 감각 추구, 논리적 선택 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="food-bitterness" />

          <AnswerEngineSection quizTitle="Food Bitterness Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Food Bitterness Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="food-bitterness" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="쓴맛 선호도 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
