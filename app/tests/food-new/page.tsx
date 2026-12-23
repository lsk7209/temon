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
const shortDescription = "처음 보는 신상품을 바로 살지 평을 볼지로 보는 신상품 시도 스타일 16유형 테스트"
// Full description for Google/AI
const fullDescription = "신상품 시도 스타일 테스트는 마트에서 처음 보는 신상품을 바로 사는지, 평을 확인하고 사는지, 기대와 달랐을 때 어떻게 반응하는지를 봅니다. 12문항으로 새로운 음식에 도전하는 방식에서 드러나는 16가지 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "food-new",
  title: "신상품 시도 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "신상품 시도 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/food-new",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("신상품 시도 스타일 테스트"),
]

export default function FoodNewPage() {
  const schemas = generateQuizSchemas({
    quizId: "food-new",
    title: "신상품 시도 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "신상품 시도 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/food-new",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="food-new-quiz-schema" data={schemas.quiz} />
      <JsonLd id="food-new-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="food-new-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 flex items-center justify-center shadow-lg">
                <Sparkles className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
                ✨ 신상품 시도 스타일 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                새로운 음식 상품을 발견했을 때의 반응과 선택 방식으로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-purple-600">12문항</div>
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
              <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 hover:from-purple-600 hover:via-pink-600 hover:to-rose-600 text-white text-lg px-8 py-6">
                <Link href="/tests/food-new/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                마트나 편의점에서 새로운 음식 상품을 발견했을 때의 반응과 선택 방식을 통해 당신의 성격 유형을 분석합니다. 
                신상품에 대한 모험심, 신중함, 트렌드 추종도 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="food-new" />

          <AnswerEngineSection quizTitle="신상품 시도 스타일 테스트" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="신상품 시도 스타일 테스트" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="food-new" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="신상품 시도 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
