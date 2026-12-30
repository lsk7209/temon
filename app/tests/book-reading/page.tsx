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
import { Badge } from "@/components/ui/badge"
import { Clock, BookOpen, Sparkles } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "책 읽는 방식, 습관으로 16유형 성향을 분석합니다. 책 한 권에 내 성격이. 12문항, 결과 공유 이미지 자동 생성."
// Full description for Google/AI
const fullDescription = "책 읽는 방식, 습관으로 16유형 성향을 분석합니다. 책 한 권에 내 성격이. 12문항, 결과 공유 이미지 자동 생성."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "book-reading",
  title: "책 읽는 습관 테스트",
  shortDescription,
  fullDescription,
  keywords: "책 테스트, 책 읽기, 읽는 습관, 성향 테스트, 심리테스트, 무료 테스트",
  canonical: "/tests/book-reading",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("책 읽는 습관 테스트"),
]

export default function BookReadingIntro() {
  const schemas = generateQuizSchemas({
    quizId: "book-reading",
    title: "책 읽는 습관 테스트",
    shortDescription,
    fullDescription,
    keywords: "책 테스트, 책 읽기, 읽는 습관, 성향 테스트, 심리테스트, 무료 테스트",
    canonical: "/tests/book-reading",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="book-reading-quiz-schema" data={schemas.quiz} />
      <JsonLd id="book-reading-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="book-reading-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-[#F7FAFC] dark:bg-gray-950">
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <div className="text-center space-y-8">
          <div className="relative mx-auto w-32 h-32 mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full animate-pulse" />
            <div className="absolute inset-2 bg-gradient-to-br from-violet-200 to-purple-300 rounded-full flex items-center justify-center">
              <span className="text-4xl animate-bounce">📚</span>
            </div>
            <div className="absolute -top-6 -left-6 text-lg animate-bounce" style={{ animationDelay: "0.5s" }}>
              📖
            </div>
            <div className="absolute -top-4 -right-8 text-lg animate-bounce" style={{ animationDelay: "1s" }}>
              📝
            </div>
            <div className="absolute -bottom-6 -left-8 text-lg animate-bounce" style={{ animationDelay: "1.5s" }}>
              ✍️
            </div>
            <div className="absolute -bottom-4 -right-6 text-lg animate-bounce" style={{ animationDelay: "2s" }}>
              📚
            </div>
          </div>

          <div className="space-y-6">
            <Badge variant="secondary" className="bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200">
              📚 NEW 테스트
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">
                책 읽는 습관으로 보는
              </span>
              <br />
              <span className="text-foreground">나의 선택 패턴 📚</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              책 읽는 방식, 습관으로 16유형 분석. 12문항, 약 3분 소요.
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
                className="h-16 px-12 text-xl bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 shadow-lg hover:shadow-xl transition-all duration-300"
                asChild
              >
                <Link href="/tests/book-reading/test">
                  <span className="text-2xl mr-3">📚</span>
                  테스트 시작하기
                </Link>
              </Button>

              <p className="text-sm text-center text-muted-foreground">
                무료 • 회원가입 불필요 • 16가지 책 읽기 스타일 분석
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 space-y-12">
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <h2 className="text-2xl font-bold flex items-center justify-center space-x-2">
                  <BookOpen className="h-6 w-6 text-violet-500" />
                  <span>이런 질문들이 나와요!</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="space-y-4">
                    <div className="p-4 bg-violet-50 dark:bg-violet-950 rounded-lg">
                      <p className="font-medium">1. 책 읽는 방식은?</p>
                      <p className="text-sm text-muted-foreground mt-1">정해진 순서 vs 그때그때</p>
                    </div>
                    <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                      <p className="font-medium">2. 읽는 속도는?</p>
                      <p className="text-sm text-muted-foreground mt-1">천천히 vs 빠르게</p>
                    </div>
                    <div className="p-4 bg-violet-50 dark:bg-violet-950 rounded-lg">
                      <p className="font-medium">3. 읽는 장소는?</p>
                      <p className="text-sm text-muted-foreground mt-1">조용한 곳 vs 어디서나</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                      <p className="font-medium">4. 읽는 계획은?</p>
                      <p className="text-sm text-muted-foreground mt-1">미리 계획 vs 그때그때</p>
                    </div>
                    <div className="p-4 bg-violet-50 dark:bg-violet-950 rounded-lg">
                      <p className="font-medium">5. 읽는 후기는?</p>
                      <p className="text-sm text-muted-foreground mt-1">후기 작성 vs 그냥 가기</p>
                    </div>
                    <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                      <p className="font-medium">6. 읽는 이유는?</p>
                      <p className="text-sm text-muted-foreground mt-1">실용성 vs 감성</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      
        <GscLandingBoost
          title="책 읽는 습관 테스트 사용법"
          summary="책을 읽는 방식은 집중 시간, 정보 습득 방식, 감정 몰입도와 연결됩니다. 이 테스트는 독서량을 평가하지 않고 책을 고르고 읽고 기억하는 패턴을 통해 나에게 맞는 성향을 가볍게 보여줍니다."
          guides={[
            {
              title: "읽는 속도보다 방식",
              description:
                "빠르게 많이 읽는지보다 밑줄, 메모, 완독 여부, 동시에 여러 권을 읽는지 같은 습관을 중심으로 봅니다.",
            },
            {
              title: "선호 장르와 집중감",
              description:
                "정보형 글을 좋아하는지, 이야기 몰입을 좋아하는지에 따라 결과의 대화 포인트가 달라집니다.",
            },
            {
              title: "공부·취향 테스트와 연결",
              description:
                "독서 습관 결과는 공부 방식, 음악 취향, 주말 루틴 테스트와 같이 보면 더 입체적으로 해석할 수 있습니다.",
            },
          ]}
          relatedLinks={[
            { href: "/tests/study-mbti", label: "공부 스타일 테스트" },
            { href: "/tests/music-taste", label: "음악 취향 테스트" },
            { href: "/tests/weekend-hobby", label: "주말 취미 테스트" },
          ]}
          tone="indigo"
        />

        <section className="mt-12">
          <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
            <CardContent className="p-8">
              <h2 className="mb-4 text-2xl font-bold">책을 대하는 방식으로 보는 독서 습관</h2>
              <div className="space-y-4 text-left leading-7 text-slate-700 dark:text-slate-200">
                <p>책 읽는 습관 테스트는 몇 권을 읽는지보다 책을 읽는 방식을 봅니다. 정해진 순서대로 처음부터 읽는지 마음 가는 부분부터 읽는지, 읽기 전에 목표를 정하는지 그날그날 읽는지, 천천히 꼼꼼하게 읽는지 필요한 부분을 빠르게 읽는지가 계획과 즉흥의 차이를 보여 줍니다.</p>
                <p>조용한 곳에서 혼자 읽는지 어디서든 사람들과 함께 읽는지, 친구가 같이 읽자고 할 때 반기는지, 다 읽은 책을 바로 공유하는지 혼자 간직하는지는 에너지를 쓰는 방향과 이어집니다. 책을 고르는 기준이 의미와 감성인지 실용과 효율인지, 책을 덮은 뒤 차분함을 느끼는지 즐거움을 느끼는지도 함께 봅니다.</p>
                <p>결과는 12가지 선택을 합쳐 16가지 독서 유형 가운데 하나로 보여 줍니다. 많이 읽는 사람이 좋은 유형이라는 뜻은 없으며, 나에게 맞는 독서 방식과 다음에 읽을 책을 고를 때 참고할 단서를 가볍게 얻는 테스트입니다.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <div className="mt-12">
          <AnswerEngineSection quizTitle="책 읽는 습관 테스트" />
        </div>

        <div className="mt-12">
          <LandingConversionSection quizTitle="책 읽는 습관 테스트" />
        </div>

        <div className="mt-12">
          <RelatedTestsSection testId="book-reading" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="책 읽는 습관 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
