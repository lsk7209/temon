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
import { Scale } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "계량 스타일로 알아보는 나의 성격 유형 테스트"
// Full description for Google/AI
const fullDescription = "계량 스타일 테스트로 알아보는 나의 성격! 12개의 질문으로 16가지 유형 중 당신은 어떤 유형일까요? 재미있는 계량 스타일 테스트를 지금 바로 무료로 시작해보세요."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "cooking-measurement",
  title: "계량 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "계량 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/cooking-measurement",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("계량 스타일 테스트"),
]

export default function CookingMeasurementPage() {
  const schemas = generateQuizSchemas({
    quizId: "cooking-measurement",
    title: "계량 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "계량 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/cooking-measurement",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="cooking-measurement-quiz-schema" data={schemas.quiz} />
      <JsonLd id="cooking-measurement-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="cooking-measurement-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center shadow-lg">
                <Scale className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
                ⚖️ 계량 스타일 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                계량 스타일로 알아보는 나의 성격 유형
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
                <div className="text-2xl font-bold text-blue-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 text-white text-lg px-8 py-6">
                <Link href="/tests/cooking-measurement/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                계량 스타일과 계량 방식을 선택하는 패턴, 계량을 즐기는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                계량 스타일은 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <AutoGscLandingBoost testId="cooking-measurement" />

        <section className="mt-12">
          <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
            <CardContent className="p-8">
              <h2 className="mb-4 text-2xl font-bold">계량하는 방식으로 보는 요리 습관</h2>
              <div className="space-y-4 text-left leading-7 text-slate-700 dark:text-slate-200">
                <p>계량 스타일 테스트는 요리 실력보다 재료를 계량하는 방식을 봅니다. 레시피에 밀가루 200g이라고 적혀 있는데 계량컵이 없을 때 눈대중으로 넣는지 저울을 찾는지, 레시피를 잃어버렸을 때 감으로 만드는지 다시 찾아보는지, 재료가 열다섯 가지일 때 중요한 것만 재는지 모두 재는지가 계획과 즉흥의 차이를 보여 줍니다.</p>
                <p>설탕과 소금을 잘못 쟀을 때 당황해서 대충 고치는지 침착하게 다시 재는지, 레시피대로 만들었는데 맛이 이상할 때 맛을 보며 조정하는지 계량부터 다시 확인하는지는 문제를 푸는 방식을 드러냅니다. 배가 고프거나 친구가 빨리 해 달라고 재촉할 때 속도를 택하는지 정확함을 지키는지도 함께 봅니다.</p>
                <p>결과는 12가지 선택을 합쳐 16가지 계량 유형 가운데 하나로 보여 줍니다. 꼼꼼한 사람이 더 잘한다는 뜻은 없으며, 나에게 맞는 요리 방식을 찾는 데 참고하는 가벼운 습관 테스트입니다.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="mt-12">
          <AnswerEngineSection quizTitle="계량 스타일 테스트" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="계량 스타일 테스트" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="cooking-measurement" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="계량 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
