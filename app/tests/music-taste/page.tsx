import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import { FAQSection } from "@/components/faq-section"
import { GscLandingBoost } from "@/components/gsc-landing-boost"
import { RelatedTestsSection } from "@/components/related-tests-section"
import { generateQuizMetadata, generateQuizSchemas } from "@/lib/quiz-seo-utils"
import { getTopicQuizFAQs } from "@/lib/quiz-topic-copy"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Music } from "lucide-react"

// Naver-optimized description (under 80 chars)
const shortDescription = "음악 취향 테스트로 플레이리스트 습관과 노래 선택 성향을 확인하세요."
// Full description for Google/AI
const fullDescription = "음악 취향 테스트로 플레이리스트 습관, 노래 선택 기준, 감정 몰입 방식을 확인하세요. 12문항으로 나와 닮은 음악 성격 유형을 무료로 볼 수 있습니다."

export const metadata: Metadata = generateQuizMetadata({
  quizId: "music-taste",
  title: "음악 취향 성격 테스트",
  shortDescription,
  fullDescription,
  keywords: "음악 취향 테스트, 노래 취향 테스트, 음악 성격 테스트, 플레이리스트 테스트, MBTI, 음악 테스트, 심리테스트, 무료 테스트",
  canonical: "/tests/music-taste",
  questionCount: 12,
  duration: "PT3M",
})

const faqs = [
  ...getTopicQuizFAQs("음악 취향 성격 테스트"),
  {
    question: "음악 취향 테스트는 무엇을 확인하나요?",
    answer:
      "자주 듣는 노래, 플레이리스트 정리 방식, 음악을 고르는 순간을 바탕으로 감성형, 분석형, 몰입형 같은 성향을 확인합니다.",
  },
  {
    question: "노래 취향 테스트와 MBTI 테스트는 다른가요?",
    answer:
      "정식 MBTI 검사는 아니며 음악을 듣는 습관을 이번 답변으로 가볍게 해석하는 무료 퀴즈입니다. 실제 성격이나 친구와의 궁합을 판단하는 데 쓰지 마세요.",
  },
  {
    question: "추천 플레이리스트에 실제 노래가 들어 있나요?",
    answer: "아니요. 결과에 보이는 플레이리스트는 ‘밤 감성 드라이브’처럼 나만의 목록을 만들어 볼 수 있는 주제입니다. 노래 목록을 생성하거나 음악 서비스에 연결하지 않습니다.",
  },
]

const resultGuides = [
  {
    title: "12문항에는 어떻게 답하나요?",
    description:
      "두 선택지가 모두 맞아도 괜찮아요. 최근 일주일에 음악을 가장 자주 들었던 상황을 떠올리고, 그때 더 가까운 쪽을 골라보세요.",
  },
  {
    title: "결과를 받으면 무엇을 볼 수 있나요?",
    description:
      "유형 이름과 듣는 습관의 해석, 추천 장르, 플레이리스트 주제와 시도해 볼 행동이 나옵니다. 실제 노래 목록이 아니라 곡을 고를 때 써 볼 아이디어예요.",
  },
  {
    title: "친구와 어떻게 비교하나요?",
    description:
      "결과 화면의 ‘결과 공유하기’를 누르면 기기 공유 메뉴가 열리거나 링크를 복사할 수 있습니다. 유형 글자보다 ‘신곡을 어떻게 발견해?’처럼 각자 답한 상황부터 이야기해 보세요.",
  },
]

export default function MusicTasteIntro() {
  const schemas = generateQuizSchemas({
    quizId: "music-taste",
    title: "음악 취향 성격 테스트",
    shortDescription,
    fullDescription,
    keywords: "음악 취향 테스트, 노래 취향 테스트, 음악 성격 테스트, 플레이리스트 테스트, MBTI, 음악 테스트, 심리테스트, 무료 테스트",
    canonical: "/tests/music-taste",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  })

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="music-taste-quiz-schema" data={schemas.quiz} />
      <JsonLd id="music-taste-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="music-taste-faq-schema" data={schemas.faq} />}

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-purple-950 dark:via-pink-950 dark:to-blue-950">
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <div className="text-center space-y-8">
          {/* Animated Music Elements */}
          <div className="relative mx-auto w-32 h-32 mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full animate-pulse" />
            <div className="absolute inset-2 bg-gradient-to-br from-purple-200 to-pink-300 rounded-full flex items-center justify-center">
              <span className="text-4xl animate-bounce">🎧</span>
            </div>
            {/* Floating music elements */}
            <div className="absolute -top-6 -left-6 text-lg animate-bounce" style={{ animationDelay: "0.5s" }}>
              🎵
            </div>
            <div className="absolute -top-4 -right-8 text-lg animate-bounce" style={{ animationDelay: "1s" }}>
              🎶
            </div>
            <div className="absolute -bottom-6 -left-8 text-lg animate-bounce" style={{ animationDelay: "1.5s" }}>
              🎼
            </div>
            <div className="absolute -bottom-4 -right-6 text-lg animate-bounce" style={{ animationDelay: "2s" }}>
              🔊
            </div>
          </div>

          <div className="space-y-6">
            <Badge variant="secondary" className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
              🎧 NEW 테스트
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                내 플레이리스트 속 성격,
              </span>
              <br />
              <span className="text-foreground">당신은 어떤 음악 타입?</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              같은 노래라도 누군가는 가사를, 누군가는 리듬을 먼저 들어요.
              <br />
              12문항에 답하며 나의 감상 습관을 가볍게 돌아보세요.
            </p>

            {/* Stats */}
            <div className="flex justify-center items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>약 3분</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>12문항</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="space-y-4">
              <Button
                size="lg"
                className="h-16 px-12 text-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg hover:shadow-xl transition-all duration-300 group"
                asChild
              >
                <Link href="/tests/music-taste/test">
                  <span className="text-2xl mr-3 group-hover:animate-bounce">🎵</span>
                  테스트 시작하기
                </Link>
              </Button>

              <p className="text-sm text-center text-muted-foreground">무료 · 회원가입 없이 이용 · 16가지 결과 유형</p>
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="mt-20 space-y-12">
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <h2 className="text-2xl font-bold flex items-center justify-center space-x-2">
                  <Music className="h-6 w-6 text-purple-500" />
                  <span>이런 질문들이 나와요!</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="space-y-4">
                    <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                      <p className="font-medium">🎵 새로운 음악을 발견할 때</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">친구 추천을 믿는다 vs 혼자 찾아 듣는다</p>
                    </div>
                    <div className="p-4 bg-pink-50 dark:bg-pink-950 rounded-lg">
                      <p className="font-medium">🎶 음악 재생은 언제?</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">이동 중/출퇴근길 vs 잠들기 전/감정 정리 시간</p>
                    </div>
                    <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                      <p className="font-medium">🎼 플레이리스트를 정리할 때</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">테마별로 체계적으로 정리 vs 듣고 싶은 대로 즉흥 추가</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                      <p className="font-medium">🎧 노래를 듣는 이유는</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">집중력 향상/작업용 vs 위로/감정 해소</p>
                    </div>
                    <div className="p-4 bg-pink-50 dark:bg-pink-950 rounded-lg">
                      <p className="font-medium">🎤 콘서트 갈 때</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">사람들과 어울리는 게 즐겁다 vs 공연 자체에 몰입한다</p>
                    </div>
                    <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                      <p className="font-medium">🎹 슬플 때 듣는 노래는</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">분위기를 전환시키는 밝은 곡 vs 감정을 더 깊게 공감하는 곡</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Character Preview */}
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <h2 className="text-2xl font-bold">🎭 16가지 음악 유형 중 8가지 미리보기</h2>
                <p className="text-muted-foreground">당신은 어떤 음악 취향을 가지고 있을까요?</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { emoji: "🎈", name: "감정폭발 플레이리스트러", type: "ENFP" },
                    { emoji: "🌙", name: "감정선 뮤지션", type: "INFP" },
                    { emoji: "🤝", name: "감성공유 DJ", type: "ENFJ" },
                    { emoji: "📖", name: "감정분석 리스너", type: "INFJ" },
                    { emoji: "🧪", name: "실험적 믹서", type: "ENTP" },
                    { emoji: "🔬", name: "사운드 엔지니어", type: "INTP" },
                    { emoji: "🧱", name: "전략적 큐레이터", type: "ENTJ" },
                    { emoji: "📐", name: "플레이리스트 설계자", type: "INTJ" },
                  ].map((character) => (
                    <div
                      key={character.type}
                      className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 rounded-lg text-center"
                    >
                      <div className="text-2xl mb-1">{character.emoji}</div>
                      <div className="text-xs font-medium">{character.name}</div>
                      <div className="text-xs text-muted-foreground">{character.type}</div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <section aria-labelledby="music-taste-result-guide" className="rounded-2xl border border-purple-200 bg-white p-6 shadow-sm dark:border-purple-900 dark:bg-slate-900 md:p-8">
            <h2 id="music-taste-result-guide" className="text-2xl font-bold">음악 취향 테스트 결과를 읽는 법</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              결과에 붙는 네 글자는 이번에 고른 음악 상황을 묶는 퀴즈용 코드예요. 평소 장르나 실제 MBTI가 같아야 한다는 뜻은 아니며, 정답이나 점수 순위도 없습니다.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <article className="space-y-2 rounded-lg bg-purple-50 p-4 dark:bg-purple-950">
                <h3 className="font-semibold">감정선 뮤지션(INFP)</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  가사와 의미를 따라 듣는 스타일로 소개돼요. 이 해석이 맞는지 확인하려면 가사가 기억에 남은 곡 두 곡을 고르고, 어느 구절에서 멈추게 되는지 적어보세요.
                </p>
              </article>
              <article className="space-y-2 rounded-lg bg-pink-50 p-4 dark:bg-pink-950">
                <h3 className="font-semibold">플레이리스트 설계자(INTJ)</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  듣는 목적과 순서를 고려하는 스타일로 소개돼요. 집중용과 산책용 목록에 각각 세 곡을 담아 보면, 같은 장르라도 상황에 따라 고르는 기준이 다른지 비교할 수 있습니다.
                </p>
              </article>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              위 두 이름은 결과 화면에 나오는 예시입니다. 한 문항의 답으로 정해지지 않으며, 상황을 달리 떠올려 다시 답하면 결과도 달라질 수 있어요.
            </p>
          </section>
        </div>

        <GscLandingBoost
          title="테스트 시작부터 결과 공유까지"
          summary="두 선택지 중 하나를 고르는 12문항입니다. 친구 추천과 혼자 찾기, 테마별 정리와 즉흥 추가처럼 익숙한 음악 상황을 비교해요."
          guides={resultGuides}
          relatedLinks={[
            { href: "/tests/kpop-idol", label: "아이돌 포지션 테스트" },
            { href: "/tests/instagram-story", label: "인스타 스토리 성격 테스트" },
            { href: "/tests/phone-usage", label: "폰 사용 성향 테스트" },
          ]}
          tone="pink"
        />
      
        <div className="mt-12">
          <RelatedTestsSection testId="music-taste" />
        </div>

        {/* FAQ Section for AI Bot Optimization */}
        <section className="mt-12 mb-8">
          <FAQSection faqs={faqs} title="음악 취향 성격 테스트 자주 묻는 질문" />
        </section>
</main>
    </div>
    </>
  )
}
