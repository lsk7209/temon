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
import { Salad } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "아삭한 샐러드냐 부드러운 수프냐, 식감 취향으로 보는 아삭함 선호도 16유형"
// Full description for Google/AI
const fullDescription = "아삭함 선호도 테스트는 아삭한 샐러드와 부드러운 수프 중 무엇을 고르는지, 너무 딱딱할 때 어떻게 하는지, 아삭한 메뉴를 찾는 이유를 봅니다. 12문항으로 채소처럼 아삭한 식감을 좋아하는 정도에서 드러나는 16가지 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "food-crunchy",
  title: "아삭함 선호도 테스트",
  shortDescription,
  fullDescription,
  keywords: "아삭함 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/food-crunchy",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("아삭함 선호도 테스트"),
]

export default function FoodCrunchyPage() {
  const schemas = generateQuizSchemas({
    quizId: "food-crunchy",
    title: "아삭함 선호도 테스트",
    shortDescription,
    fullDescription,
    keywords: "아삭함 선호도 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/food-crunchy",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="food-crunchy-quiz-schema" data={schemas.quiz} />
      <JsonLd id="food-crunchy-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="food-crunchy-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center shadow-lg">
                <Salad className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                🥗 아삭함 선호도 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                아삭함을 좋아하는 정도와 방식으로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-green-600">12문항</div>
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
              <Button asChild size="lg" className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white text-lg px-8 py-6">
                <Link href="/tests/food-crunchy/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                아삭함을 좋아하는 정도와 아삭한 음식을 선택하는 방식, 아삭함을 즐기는 패턴을 통해 당신의 성격 유형을 분석합니다. 
                아삭함에 대한 선호도는 신선함, 만족감, 감각 추구, 논리적 선택 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="food-crunchy" />

          <AnswerEngineSection quizTitle="Food Crunchy Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Food Crunchy Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="food-crunchy" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="아삭함 선호도 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
