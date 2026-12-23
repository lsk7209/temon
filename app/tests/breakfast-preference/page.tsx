import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import { FAQSection } from "@/components/faq-section"
import { AnswerEngineSection } from "@/components/answer-engine-section"
import { GscLandingBoost } from "@/components/gsc-landing-boost"
import { LandingConversionSection } from "@/components/landing-conversion-section"
import { RelatedTestsSection } from "@/components/related-tests-section"
import { generateQuizMetadata, generateQuizSchemas } from "@/lib/quiz-seo-utils"
import { getTopicQuizFAQs } from "@/lib/quiz-topic-copy"
import { Card, CardContent } from "@/components/ui/card"
import { Sun } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "아침 메뉴가 고민될 때, 새 메뉴를 봤을 때의 선택으로 보는 아침 식사 16유형 테스트"
// Full description for Google/AI
const fullDescription = "아침 식사 선호도 테스트는 아침 메뉴를 고르기 어려울 때, 새 메뉴를 발견했을 때, 양이 많아 다 못 먹을 때의 선택을 봅니다. 12문항으로 하루를 시작하는 식사 방식에서 드러나는 취향과 성향을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "breakfast-preference",
  title: "아침 식사 선호도 테스트",
  shortDescription,
  fullDescription,
  keywords: "아침 식사 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/breakfast-preference",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("아침 식사 선호도 테스트"),
]

export default function BreakfastPreferencePage() {
  const schemas = generateQuizSchemas({
    quizId: "breakfast-preference",
    title: "아침 식사 선호도 테스트",
    shortDescription,
    fullDescription,
    keywords: "아침 식사 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/breakfast-preference",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="breakfast-preference-quiz-schema" data={schemas.quiz} />
      <JsonLd id="breakfast-preference-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="breakfast-preference-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                <Sun className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                🌅 아침 식사 선호도 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                아침 식사 선호도로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-yellow-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-orange-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-amber-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white text-lg px-8 py-6">
                <Link href="/tests/breakfast-preference/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                아침 식사에 대한 선호도와 아침 식사를 선택하는 방식, 아침 식사를 즐기는 패턴을 통해 당신의 성격 유형을 분석합니다. 
                아침 식사에 대한 선호도는 생활 패턴, 안정성, 감각 추구, 논리적 선택 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <GscLandingBoost
          title="아침 식사 취향 테스트는 무엇을 알려주나요?"
          summary="아침에 무엇을 먹고 어떻게 고르는지는 하루를 시작하는 방식과 연결됩니다. 이 테스트는 식단을 평가하기보다 든든함, 속도, 익숙함, 기분 전환 중 내가 무엇을 우선하는지 가볍게 보여줍니다."
          guides={[
            {
              title: "하루 시작 방식 확인",
              description:
                "든든한 한 끼를 선호하는지, 가볍고 빠른 선택을 선호하는지에 따라 결과의 핵심 성향이 달라집니다.",
            },
            {
              title: "선택 기준 읽기",
              description:
                "맛, 포만감, 건강함, 준비 시간을 어떻게 비교하는지 보면 일상 의사결정 방식도 함께 보입니다.",
            },
            {
              title: "다른 식습관 테스트와 비교",
              description:
                "아침 식사 결과는 커피, 간식, 저녁 메뉴 테스트와 같이 보면 하루 루틴 성향을 더 쉽게 해석할 수 있습니다.",
            },
          ]}
          relatedLinks={[
            { href: "/tests/morning-coffee", label: "아침 커피 테스트" },
            { href: "/tests/snack-preference", label: "간식 취향 테스트" },
            { href: "/tests/evening-meal", label: "저녁 메뉴 테스트" },
          ]}
          tone="orange"
        />

        <div className="mt-12">
          <AnswerEngineSection quizTitle="Breakfast Preference Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Breakfast Preference Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="breakfast-preference" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="아침 식사 선호도 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
