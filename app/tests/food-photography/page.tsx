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
import { Badge } from "@/components/ui/badge"
import { Clock, Camera, Sparkles } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "먹기 전에 구도를 잡을지 바로 먹을지로 보는 음식 사진 스타일 16유형 테스트"
// Full description for Google/AI
const fullDescription = "음식 사진 스타일 테스트는 먹기 전에 구도를 고민해 사진을 찍는지, 바로 먹는지, SNS에 올리는지를 봅니다. 12문항으로 음식 앞에서 드러나는 기록 습관과 공유 방식을 16가지 결과로 정리합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "food-photography",
  title: "음식 사진 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "음식 테스트, 사진 테스트, 촬영 스타일, 성향 테스트, 심리테스트, 무료 테스트",
  canonical: "/tests/food-photography",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("음식 사진 스타일 테스트"),
]

export default function FoodPhotographyIntro() {
  const schemas = generateQuizSchemas({
    quizId: "food-photography",
    title: "음식 사진 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "음식 테스트, 사진 테스트, 촬영 스타일, 성향 테스트, 심리테스트, 무료 테스트",
    canonical: "/tests/food-photography",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="food-photography-quiz-schema" data={schemas.quiz} />
      <JsonLd id="food-photography-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="food-photography-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-[#F7FAFC] dark:bg-gray-950">
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <div className="text-center space-y-8">
          <div className="relative mx-auto w-32 h-32 mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full animate-pulse" />
            <div className="absolute inset-2 bg-gradient-to-br from-pink-200 to-rose-300 rounded-full flex items-center justify-center">
              <span className="text-4xl animate-bounce">📸</span>
            </div>
            <div className="absolute -top-6 -left-6 text-lg animate-bounce" style={{ animationDelay: "0.5s" }}>
              🍕
            </div>
            <div className="absolute -top-4 -right-8 text-lg animate-bounce" style={{ animationDelay: "1s" }}>
              ✨
            </div>
            <div className="absolute -bottom-6 -left-8 text-lg animate-bounce" style={{ animationDelay: "1.5s" }}>
              📱
            </div>
            <div className="absolute -bottom-4 -right-6 text-lg animate-bounce" style={{ animationDelay: "2s" }}>
              💡
            </div>
          </div>

          <div className="space-y-6">
            <Badge variant="secondary" className="bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200">
              📸 NEW 테스트
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                음식 사진 스타일로 보는
              </span>
              <br />
              <span className="text-foreground">나의 선택 패턴 📸</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              음식 사진 찍는 방식으로 16유형 분석. 12문항, 약 3분 소요.
            </p>

            <div className="flex justify-center items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>3분 소요</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>12문항</span>
              </div>
            </div>

            <div className="space-y-4">
              <Button
                size="lg"
                className="h-16 px-12 text-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg hover:shadow-xl transition-all duration-300"
                asChild
              >
                <Link href="/tests/food-photography/test">
                  <span className="text-2xl mr-3">📸</span>
                  테스트 시작하기
                </Link>
              </Button>

              <p className="text-sm text-center text-muted-foreground">
                무료 • 회원가입 불필요 • 16가지 사진 스타일 분석
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 space-y-12">
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <h2 className="text-2xl font-bold flex items-center justify-center space-x-2">
                  <Camera className="h-6 w-6 text-pink-500" />
                  <span>이런 질문들이 나와요!</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="space-y-4">
                    <div className="p-4 bg-pink-50 dark:bg-pink-950 rounded-lg">
                      <p className="font-medium">1. 촬영 방식은?</p>
                      <p className="text-sm text-muted-foreground mt-1">계획적으로 vs 즉흥적으로</p>
                    </div>
                    <div className="p-4 bg-rose-50 dark:bg-rose-950 rounded-lg">
                      <p className="font-medium">2. 구도 선택은?</p>
                      <p className="text-sm text-muted-foreground mt-1">정확히 vs 감각적으로</p>
                    </div>
                    <div className="p-4 bg-pink-50 dark:bg-pink-950 rounded-lg">
                      <p className="font-medium">3. 촬영 이유는?</p>
                      <p className="text-sm text-muted-foreground mt-1">감성 vs 기록</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-rose-50 dark:bg-rose-950 rounded-lg">
                      <p className="font-medium">4. 공유 태도는?</p>
                      <p className="text-sm text-muted-foreground mt-1">적극적으로 vs 조용히</p>
                    </div>
                    <div className="p-4 bg-pink-50 dark:bg-pink-950 rounded-lg">
                      <p className="font-medium">5. 편집 스타일은?</p>
                      <p className="text-sm text-muted-foreground mt-1">완벽하게 vs 자연스럽게</p>
                    </div>
                    <div className="p-4 bg-rose-50 dark:bg-rose-950 rounded-lg">
                      <p className="font-medium">6. 촬영 후 느낌은?</p>
                      <p className="text-sm text-muted-foreground mt-1">즐거움 vs 만족감</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      
        <div className="mt-12">
          <AutoGscLandingBoost testId="food-photography" />

          <AnswerEngineSection quizTitle="Food Photography Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Food Photography Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="food-photography" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="음식 사진 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
