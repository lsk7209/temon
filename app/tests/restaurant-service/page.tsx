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
import { HandHeart } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "서비스 선호도로 알아보는 나의 성격 유형 테스트"
// Full description for Google/AI
const fullDescription = "서비스 선호도 테스트로 알아보는 나의 성격! 12개의 질문으로 16가지 유형 중 당신은 어떤 유형일까요? 재미있는 서비스 선호도 테스트를 지금 바로 무료로 시작해보세요."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "restaurant-service",
  title: "서비스 선호도 테스트",
  shortDescription,
  fullDescription,
  keywords: "서비스 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/restaurant-service",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("서비스 선호도 테스트"),
]

export default function RestaurantServicePage() {
  const schemas = generateQuizSchemas({
    quizId: "restaurant-service",
    title: "서비스 선호도 테스트",
    shortDescription,
    fullDescription,
    keywords: "서비스 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/restaurant-service",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="restaurant-service-quiz-schema" data={schemas.quiz} />
      <JsonLd id="restaurant-service-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="restaurant-service-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 flex items-center justify-center shadow-lg">
                <HandHeart className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                🤝 서비스 선호도 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                서비스 선호도로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-emerald-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-teal-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-cyan-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600 text-white text-lg px-8 py-6">
                <Link href="/tests/restaurant-service/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                서비스 선호도와 선택 방식을 선택하는 패턴, 서비스를 즐기는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                서비스 선호도는 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <section className="mt-12">
          <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
            <CardContent className="p-8">
              <h2 className="mb-4 text-2xl font-bold">식당 서비스를 대하는 방식으로 보는 성향</h2>
              <div className="space-y-4 text-left leading-7 text-slate-700 dark:text-slate-200">
                <p>서비스 선호도 테스트는 좋은 식당을 고르는 기준보다 식당에서 받는 서비스에 어떻게 반응하는지를 봅니다. 직원이 메뉴를 추천해 줄 때 듣고 고르는지 미리 정한 메뉴로 주문하는지, 물이나 냅킨을 먼저 챙겨 주는 것을 반기는지 필요할 때 부탁하는 쪽이 편한지, 주문을 다시 확인해 주면 안심이 되는지가 판단 기준을 보여 줍니다.</p>
                <p>직원이 말을 걸 때 즐겁게 대화하는지 조용히 식사하는지는 사람들과 에너지를 주고받는 방식을 드러냅니다. 서비스가 느릴 때 기다리며 다른 계획을 세우는지 주변을 구경하는지, 직원이 실수했을 때 바로 정정을 부탁하는지 너그럽게 넘어가는지, 불편한 점이 있으면 직접 말하는지 다음에 안 가는 쪽을 고르는지도 함께 봅니다.</p>
                <p>결과는 12가지 선택을 합쳐 16가지 서비스 선호 유형 가운데 하나로 보여 줍니다. 까다로운 손님인지 평가하는 테스트가 아니라, 나와 일행에게 편한 식당을 고를 때 참고하는 가벼운 취향 테스트입니다.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="mt-12">
          <AutoGscLandingBoost testId="restaurant-service" />

          <AnswerEngineSection quizTitle="서비스 선호도 테스트" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="서비스 선호도 테스트" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="restaurant-service" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="서비스 선호도 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
