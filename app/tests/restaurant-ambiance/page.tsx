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
import { Sparkles } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "분위기 선호도로 알아보는 나의 성격 유형 테스트"
// Full description for Google/AI
const fullDescription = "분위기 선호도 테스트로 알아보는 나의 성격! 12개의 질문으로 16가지 유형 중 당신은 어떤 유형일까요? 재미있는 분위기 선호도 테스트를 지금 바로 무료로 시작해보세요."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "restaurant-ambiance",
  title: "분위기 선호도 테스트",
  shortDescription,
  fullDescription,
  keywords: "분위기 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/restaurant-ambiance",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("분위기 선호도 테스트"),
]

export default function RestaurantAmbiancePage() {
  const schemas = generateQuizSchemas({
    quizId: "restaurant-ambiance",
    title: "분위기 선호도 테스트",
    shortDescription,
    fullDescription,
    keywords: "분위기 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/restaurant-ambiance",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="restaurant-ambiance-quiz-schema" data={schemas.quiz} />
      <JsonLd id="restaurant-ambiance-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="restaurant-ambiance-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400 via-blue-400 to-sky-400 flex items-center justify-center shadow-lg">
                <Sparkles className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-600 bg-clip-text text-transparent">
                ✨ 분위기 선호도 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                분위기 선호도로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-indigo-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-blue-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-sky-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-indigo-500 via-blue-500 to-sky-500 hover:from-indigo-600 hover:via-blue-600 hover:to-sky-600 text-white text-lg px-8 py-6">
                <Link href="/tests/restaurant-ambiance/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                분위기 선호도와 선택 방식을 선택하는 패턴, 분위기를 즐기는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                분위기 선호도는 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <section className="mt-12">
          <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
            <CardContent className="p-8">
              <h2 className="mb-4 text-2xl font-bold">식당 분위기를 고르는 방식으로 보는 취향</h2>
              <div className="space-y-4 text-left leading-7 text-slate-700 dark:text-slate-200">
                <p>분위기 선호도 테스트는 음식 맛보다 식당의 분위기에 어떻게 반응하는지를 봅니다. 어둡고 로맨틱한 조명을 반기는지 불편해하는지, 음악이 크게 나오고 사람들로 북적이는 곳이 활기차서 좋은지 시끄러워서 힘든지, 조용하고 차분한 곳이 편한지 답답한지가 에너지를 얻는 방향을 보여 줍니다.</p>
                <p>창가 자리를 고르는지 안쪽 자리를 고르는지, 야외 테라스를 좋아하는지 실내가 편한지, 화려하고 독특한 인테리어를 재미있어하는지 과하다고 느끼는지는 새로움을 대하는 태도를 드러냅니다. 분위기가 예상과 다를 때 그대로 즐기는지 다른 곳을 찾는지, 친구들과 갈 때 일행의 취향을 먼저 생각하는지, 마음에 드는 곳을 단골로 삼는지 또 새로운 곳을 찾는지도 함께 봅니다.</p>
                <p>결과는 12가지 선택을 합쳐 16가지 분위기 선호 유형 가운데 하나로 보여 줍니다. 좋은 식당을 평가하는 기준이 아니라, 약속 장소를 고를 때 나와 일행에게 맞는 분위기를 가볍게 떠올려 보는 취향 테스트입니다.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="mt-12">
          <AutoGscLandingBoost testId="restaurant-ambiance" />

          <AnswerEngineSection quizTitle="분위기 선호도 테스트" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="분위기 선호도 테스트" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="restaurant-ambiance" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="분위기 선호도 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
