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
import { Moon } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "메뉴 고민, 입에 안 맞는 음식, 합석 제안에 대한 반응으로 보는 저녁 식사 16유형"
// Full description for Google/AI
const fullDescription = "저녁 식사 선호도 테스트는 저녁 식당에서 메뉴를 고르기 어려울 때, 음식이 입에 맞지 않을 때, 친구가 합석하자고 할 때의 반응을 봅니다. 12문항으로 저녁 외식 자리에서 드러나는 16가지 식사 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "dinner-preference",
  title: "저녁 식사 선호도 테스트",
  shortDescription,
  fullDescription,
  keywords: "저녁 식사 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/dinner-preference",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("저녁 식사 선호도 테스트"),
]

export default function DinnerPreferencePage() {
  const schemas = generateQuizSchemas({
    quizId: "dinner-preference",
    title: "저녁 식사 선호도 테스트",
    shortDescription,
    fullDescription,
    keywords: "저녁 식사 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/dinner-preference",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="dinner-preference-quiz-schema" data={schemas.quiz} />
      <JsonLd id="dinner-preference-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="dinner-preference-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center shadow-lg">
                <Moon className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                🌙 저녁 식사 선호도 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                저녁 식사 선호도로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-purple-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-indigo-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-blue-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white text-lg px-8 py-6">
                <Link href="/tests/dinner-preference/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                저녁 식사에 대한 선호도와 저녁 식사를 선택하는 방식, 저녁 식사를 즐기는 패턴을 통해 당신의 성격 유형을 분석합니다. 
                저녁 식사에 대한 선호도는 생활 패턴, 안정성, 감각 추구, 논리적 선택 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="dinner-preference" />

          <AnswerEngineSection quizTitle="Dinner Preference Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Dinner Preference Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="dinner-preference" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="저녁 식사 선호도 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
