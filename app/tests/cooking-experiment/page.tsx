import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import { FAQSection } from "@/components/faq-section"
import { GscLandingBoost } from "@/components/gsc-landing-boost"
import { AnswerEngineSection } from "@/components/answer-engine-section"
import { LandingConversionSection } from "@/components/landing-conversion-section"
import { RelatedTestsSection } from "@/components/related-tests-section"
import { generateQuizMetadata, generateQuizSchemas } from "@/lib/quiz-seo-utils"
import { getTopicQuizFAQs } from "@/lib/quiz-topic-copy"
import { Card, CardContent } from "@/components/ui/card"
import { FlaskConical } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "낯선 재료 조합과 실패에 대처하는 방식으로 보는 요리 실험 스타일 16유형 테스트"
// Full description for Google/AI
const fullDescription = "요리 실험 스타일 테스트는 재료를 낯설게 조합해 볼 때, 맛이 이상하게 나왔을 때, 실험하다 요리를 망쳤을 때의 반응을 봅니다. 12문항으로 새로운 맛에 도전하는 방식에서 드러나는 16가지 요리 실험 유형을 확인합니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "cooking-experiment",
  title: "요리 실험 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords: "요리 실험 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
  canonical: "/tests/cooking-experiment",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("요리 실험 스타일 테스트"),
]

export default function CookingExperimentPage() {
  const schemas = generateQuizSchemas({
    quizId: "cooking-experiment",
    title: "요리 실험 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords: "요리 실험 스타일 테스트, 성격 테스트, MBTI, 심리테스트, 무료 테스트",
    canonical: "/tests/cooking-experiment",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="cooking-experiment-quiz-schema" data={schemas.quiz} />
      <JsonLd id="cooking-experiment-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="cooking-experiment-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="container max-w-4xl mx-auto px-4 py-16">
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-800/90 backdrop-blur">
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg">
                <FlaskConical className="h-12 w-12 text-white" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                🧪 요리 실험 스타일 테스트
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                요리 실험 스타일로 알아보는 나의 성격 유형
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 py-8">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-yellow-600">12문항</div>
                <div className="text-sm text-muted-foreground">간단한 질문</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-amber-600">약 3분</div>
                <div className="text-sm text-muted-foreground">소요 시간</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-orange-600">16유형</div>
                <div className="text-sm text-muted-foreground">결과 분석</div>
              </div>
            </div>

            <div className="pt-8">
              <Button asChild size="lg" className="bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white text-lg px-8 py-6">
                <Link href="/tests/cooking-experiment/test">테스트 시작하기</Link>
              </Button>
            </div>

            <div className="pt-8 text-left space-y-4">
              <h2 className="text-2xl font-bold">이 테스트는?</h2>
              <p className="text-muted-foreground leading-relaxed">
                요리 실험 스타일과 실험 방식을 선택하는 패턴, 실험을 즐기는 스타일을 통해 당신의 성격 유형을 분석합니다. 
                요리 실험 스타일은 외향성, 내향성, 감성, 논리성 등 다양한 성격 특성을 반영합니다.
              </p>
            </div>
          </CardContent>
        </Card>
      
        <div className="mt-12">
          <GscLandingBoost
            title="요리 실험 테스트로 보는 레시피 응용 성향"
            summary="요리 실험 테스트는 레시피를 그대로 따르는지, 재료와 양념을 바꿔보는지 궁금한 사람을 위한 무료 성격 테스트입니다. 익숙한 조합을 선호하는지, 새로운 맛을 시도하는지, 실패 가능성을 어떻게 받아들이는지로 나의 창의적 선택 패턴을 확인합니다."
            guides={[
              {
                title: "레시피 응용 기준",
                description:
                  "정해진 방법을 따르는 편인지, 상황에 맞춰 재료를 바꾸는 편인지 구분합니다.",
              },
              {
                title: "새로운 맛 수용도",
                description:
                  "낯선 조합을 시도하는 정도와 실패를 받아들이는 방식을 함께 봅니다.",
              },
              {
                title: "요리 스타일 연결",
                description:
                  "계량, 즉흥, 플레이팅, 공유 성향 테스트와 이어 보면 더 입체적으로 이해할 수 있습니다.",
              },
            ]}
            relatedLinks={[
              { href: "/tests/cooking-recipe", label: "레시피 스타일 테스트" },
              { href: "/tests/cooking-improvise", label: "즉흥 요리 테스트" },
              { href: "/tests/cooking-measurement", label: "계량 습관 테스트" },
            ]}
            tone="orange"
          />
        </div>

        <div className="mt-12">
          <AnswerEngineSection quizTitle="Cooking Experiment Test" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="Cooking Experiment Test" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="cooking-experiment" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="요리 실험 스타일 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
