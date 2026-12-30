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
import { Droplets } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "음식을 찍어 먹는 방식으로 알아보는 나의 성격 유형 테스트"
// Full description for Google/AI
const fullDescription = "찍어 먹기 스타일 테스트로 알아보는 나의 성격! 12개의 질문으로 16가지 유형 중 당신은 어떤 유형일까요? 재미있는 찍어 먹기 스타일 테스트를 지금 바로 무료로 시작해보세요."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "food-dipping",
  title: "찍어 먹기 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "찍어 먹기 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/food-dipping",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("찍어 먹기 스타일 테스트"),
]

export default function FoodDippingPage() {
  const schemas = generateQuizSchemas({
    quizId: "food-dipping",
    title: "찍어 먹기 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "찍어 먹기 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/food-dipping",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="food-dipping-quiz-schema" data={schemas.quiz} />
      <JsonLd id="food-dipping-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="food-dipping-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 via-blue-400 to-indigo-400 flex items-center justify-center shadow-lg">
                <Droplets className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                🥢 찍어 먹기 스타일 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                음식을 찍어 먹는 방식으로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-cyan-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-blue-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-indigo-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 hover:from-cyan-600 hover:via-blue-600 hover:to-indigo-600 text-white text-lg px-8 py-6">
                <Link href="/tests/food-dipping/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                음식을 찍어 먹는 방식과 패턴을 통해 당신의 성격 유형을 분석합니다. 
                찍어 먹기 스타일은 계획성, 즉흥성, 조화 추구, 개성 추구 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <section className="mt-12">
          <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
            <CardContent className="p-8">
              <h2 className="mb-4 text-2xl font-bold">소스를 찍는 방식으로 보는 식습관</h2>
              <div className="space-y-4 text-left leading-7 text-slate-700 dark:text-slate-200">
                <p>찍어 먹기 스타일 테스트는 어떤 소스를 좋아하는지보다 소스를 대하는 방식을 봅니다. 치킨 소스나 회 초장을 듬뿍 찍는지 적당히 찍는지, 뜨거운 소스를 바로 찍는지 식을 때까지 기다리는지, 새로운 소스를 보면 바로 맛보는지 조심스럽게 확인하고 시도하는지가 즉흥과 신중함의 차이를 보여 줍니다.</p>
                <p>소스가 너무 맵거나 짤 때 같이 먹는 사람에게 말하며 웃는지 혼자 양을 줄이거나 밥과 물로 간을 맞추는지, 너무 달 때 그대로 즐기는지 다른 소스를 섞는지는 문제를 푸는 방식을 드러냅니다. 예상과 다른 맛을 새롭게 즐기는지, 소스가 떨어지면 더 달라고 하는지 그냥 먹는지, 친구가 같이 먹자고 할 때 반기는지도 함께 봅니다.</p>
                <p>결과는 12가지 선택을 합쳐 16가지 찍어 먹기 유형 가운데 하나로 보여 줍니다. 식단 조언이 아니라, 함께 먹는 자리에서 서로의 입맛과 먹는 습관을 가볍게 비교해 보는 테스트입니다.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="mt-12">
          <AutoGscLandingBoost testId="food-dipping" />

          <AnswerEngineSection quizTitle="찍어 먹기 스타일 테스트" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="찍어 먹기 스타일 테스트" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="food-dipping" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="찍어 먹기 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
