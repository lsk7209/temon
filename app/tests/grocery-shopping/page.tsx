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
import { ShoppingCart } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "장보기 스타일로 알아보는 나의 성격 유형 테스트"
// Full description for Google/AI
const fullDescription = "장보기 스타일 테스트로 알아보는 나의 성격! 12개의 질문으로 16가지 유형 중 당신은 어떤 유형일까요? 재미있는 장보기 스타일 테스트를 지금 바로 무료로 시작해보세요."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "grocery-shopping",
  title: "장보기 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "장보기 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/grocery-shopping",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("장보기 스타일 테스트"),
]

export default function GroceryShoppingPage() {
  const schemas = generateQuizSchemas({
    quizId: "grocery-shopping",
    title: "장보기 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "장보기 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/grocery-shopping",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="grocery-shopping-quiz-schema" data={schemas.quiz} />
      <JsonLd id="grocery-shopping-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="grocery-shopping-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 via-emerald-400 to-teal-400 flex items-center justify-center shadow-lg">
                <ShoppingCart className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                🛒 장보기 스타일 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                장보기 스타일로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-green-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-emerald-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-teal-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white text-lg px-8 py-6">
                <Link href="/tests/grocery-shopping/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                장보기 스타일과 구매 방식을 선택하는 패턴, 장보기를 즐기는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                장보기 스타일은 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <section className="mt-12">
          <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
            <CardContent className="p-8">
              <h2 className="mb-4 text-2xl font-bold">장을 보는 방식으로 보는 생활 습관</h2>
              <div className="space-y-4 text-left leading-7 text-slate-700 dark:text-slate-200">
                <p>장보기 스타일 테스트는 무엇을 사는지보다 장을 보는 방식을 봅니다. 장보기 목록을 카테고리별로 정리해 가는지 대충 적거나 아예 안 쓰는지, 마트에서 정해 둔 순서대로 도는지 보이는 대로 담는지, 목록을 잊어버렸을 때 휴대폰을 확인하는지 필요한 것만 떠올려 사는지가 계획형과 즉흥형의 차이를 보여 줍니다.</p>
                <p>상품을 고를 때 유통기한과 원산지, 가격을 꼼꼼히 확인하는지 느낌으로 고르는지, 예산을 넘길 것 같을 때 바로 계획을 조정하는지는 판단 기준을 드러냅니다. 혼자 조용히 장보는 쪽이 편한지 가족이나 친구와 함께 가는 쪽이 좋은지, 신상품을 먼저 집는지 익숙한 상품을 고르는지도 함께 봅니다.</p>
                <p>결과는 12가지 선택을 합쳐 16가지 장보기 유형 가운데 하나로 보여 줍니다. 알뜰한 소비를 평가하는 테스트가 아니라, 다음 장보기를 조금 더 편하게 하려면 무엇을 챙기면 좋을지 가볍게 돌아보는 생활 습관 테스트입니다.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="mt-12">
          <AutoGscLandingBoost testId="grocery-shopping" />

          <AnswerEngineSection quizTitle="장보기 스타일 테스트" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="장보기 스타일 테스트" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="grocery-shopping" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="장보기 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
