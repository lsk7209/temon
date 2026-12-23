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
import { Sprout } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "소금을 쏟았을 때, 양념이 없을 때 간 맞추는 방식으로 보는 16유형 테스트"
// Full description for Google/AI
const fullDescription = "양념 사용 스타일 테스트는 소금을 너무 많이 쏟았을 때, 필요한 고춧가루가 집에 없을 때, 간을 봤는데 맛이 이상할 때의 대처를 봅니다. 12문항으로 계량대로 넣는지 감으로 넣는지, 간을 맞추는 16가지 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "cooking-seasoning",
  title: "양념 사용 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "양념 사용 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/cooking-seasoning",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("양념 사용 스타일 테스트"),
]

export default function CookingSeasoningPage() {
  const schemas = generateQuizSchemas({
    quizId: "cooking-seasoning",
    title: "양념 사용 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "양념 사용 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/cooking-seasoning",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="cooking-seasoning-quiz-schema" data={schemas.quiz} />
      <JsonLd id="cooking-seasoning-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="cooking-seasoning-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center shadow-lg">
                <Sprout className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                🌶️ 양념 사용 스타일 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                양념 사용 스타일로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-red-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-pink-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-rose-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white text-lg px-8 py-6">
                <Link href="/tests/cooking-seasoning/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                양념 사용 스타일과 양념을 선택하는 패턴, 양념을 즐기는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                양념 사용 스타일은 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="cooking-seasoning" />

          <AnswerEngineSection quizTitle="Cooking Seasoning Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Cooking Seasoning Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="cooking-seasoning" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="양념 사용 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
