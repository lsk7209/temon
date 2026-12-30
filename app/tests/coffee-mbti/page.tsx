import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { FAQSection } from "@/components/faq-section";
import { AnswerEngineSection } from "@/components/answer-engine-section";
import { LandingConversionSection } from "@/components/landing-conversion-section";
import { RelatedTestsSection } from "@/components/related-tests-section";
import { TestExpandedIntro } from "@/components/test-expanded-intro";
import { GscLandingBoost } from "@/components/gsc-landing-boost";
import {
  generateQuizMetadata,
  generateQuizSchemas,
  getDefaultQuizFAQs,
} from "@/lib/quiz-seo-utils";
import { ExternalLink } from "lucide-react";

// Naver-optimized description (under 80 chars)
const shortDescription =
  "커피 MBTI 테스트로 아메리카노·라떼 취향에 숨은 성격 유형을 확인하세요.";
// Full description for Google/AI
const fullDescription =
  "커피 MBTI 테스트로 아메리카노, 라떼, 달달한 커피, 디카페인처럼 자주 고르는 커피 취향에 숨은 성격 유형을 확인하세요. 12문항으로 16가지 커피 유형과 추천 스타일을 무료로 제공합니다.";

export const metadata: Metadata = generateQuizMetadata({
  quizId: "coffee-mbti",
  title: "커피 MBTI 테스트",
  shortDescription,
  fullDescription,
  keywords:
    "커피 MBTI 테스트, 커피 테스트, 커피 취향 테스트, 아메리카노 테스트, 라떼 테스트, 성격 테스트, 무료 테스트",
  canonical: "/tests/coffee-mbti",
  questionCount: 12,
  duration: "PT3M",
});

const faqs = [
  ...getDefaultQuizFAQs("커피 MBTI 테스트"),
  {
    question: "이 테스트는 어떤 원리로 작동하나요?",
    answer:
      "MBTI 성격 유형 이론을 바탕으로 커피 취향과 성격의 연관성을 분석하여 제작되었습니다. 12개의 질문을 통해 당신의 성향을 파악합니다.",
  },
  {
    question: "커피를 좋아하지 않아도 테스트할 수 있나요?",
    answer:
      "네, 가능합니다. 테스트는 커피 취향을 통해 성격을 알아보는 것이지만, 커피를 자주 마시지 않으시더라도 일반적인 선호도를 바탕으로 답변하시면 됩니다.",
  },
];

const gscGuides = [
  {
    title: "커피 취향 테스트 검색",
    description:
      "아메리카노, 라떼, 달달한 음료처럼 자주 고르는 메뉴로 성향을 가볍게 확인합니다.",
  },
  {
    title: "카페 선택 습관 연결",
    description:
      "메뉴 취향뿐 아니라 카페에서 머무는 방식, 주문 속도, 새로운 메뉴 시도 성향까지 함께 봅니다.",
  },
  {
    title: "16가지 커피 유형",
    description:
      "결과는 성격을 단정하지 않고 내 취향을 설명하기 쉬운 커피 캐릭터로 정리합니다.",
  },
];

export default function CoffeeMBTI() {
  const schemas = generateQuizSchemas({
    quizId: "coffee-mbti",
    title: "커피 MBTI 테스트",
    shortDescription,
    fullDescription,
    keywords:
      "커피 MBTI 테스트, 커피 테스트, 커피 취향 테스트, 아메리카노 테스트, 라떼 테스트, 성격 테스트, 무료 테스트",
    canonical: "/tests/coffee-mbti",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  });

  return (
    <>
      {/* Structured Data for SEO/GEO */}
      <JsonLd id="coffee-mbti-quiz-schema" data={schemas.quiz} />
      <JsonLd id="coffee-mbti-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="coffee-mbti-faq-schema" data={schemas.faq} />}

      <article className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            {/* Header Section */}
            <header className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                ☕ 커피 MBTI
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                당신의 커피 취향으로 알아보는 성격 유형
              </p>
            </header>

            {/* Main Content Section */}
            <section className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <div className="space-y-8">
                <div className="text-left">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    🎯 테스트 소개
                  </h2>
                  <div className="space-y-3 text-gray-600">
                    <p>• 좋아하는 커피로 알아보는 나의 성격</p>
                    <p>• 16가지 커피 유형 중 당신의 유형은?</p>
                    <p>• 커피 취향에 숨겨진 성격 특성 발견</p>
                    <p>• 나에게 맞는 완벽한 커피 추천</p>
                  </div>
                </div>

                <div className="text-left border-t pt-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    커피 취향으로 성격을 읽는 방식
                  </h2>
                  <div className="space-y-4 leading-7 text-gray-700">
                    <p>
                      커피 MBTI는 좋아하는 메뉴 하나로 유형을 정하지 않습니다. 카페에
                      도착해 주문을 미리 정해 두는지, 줄을 서서 그 자리에서 고르는지처럼
                      주문하는 순서와 속도를 먼저 봅니다. 회의 중에 커피가 식었을 때 새로
                      뽑아 오는지, 얼음을 넣어 아이스로 바꾸는지도 같은 축에서 읽습니다.
                    </p>
                    <p>
                      첫 모닝커피로 따뜻한 아메리카노를 고르는지 오늘 나온 신메뉴를
                      고르는지, 원두를 고를 때 로스팅·산미표를 보는지 바리스타 추천을
                      따르는지는 익숙한 맛을 믿는 쪽과 새로운 경험을 찾는 쪽을 나눕니다.
                    </p>
                    <p>
                      단맛 없이 본연의 맛을 찾는지 당 충전을 행복으로 느끼는지, 일회용
                      컵의 실용성을 따르는지 머그컵의 분위기를 따르는지는 판단 기준을
                      보여 줍니다. 친구가 주문을 못 정할 때 바로 추천해 주는지, 기다리며
                      앱을 구경하는지는 사람들 사이에서 에너지를 쓰는 방식을 보여 줍니다.
                    </p>
                    <p>
                      결과는 이런 12가지 선택을 합쳐 16가지 커피 유형 가운데 하나로
                      보여 줍니다. 진단이 아니라 내 카페 습관을 설명하는 이름이니, 결과가
                      어색하게 느껴지면 어떤 문항에서 망설였는지 다시 떠올려 보세요.
                    </p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                    <div className="text-center">
                      <div className="font-semibold text-amber-600">
                        소요시간
                      </div>
                      <div>약 3분</div>
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-amber-600">문항수</div>
                      <div>12문항</div>
                    </div>
                  </div>
                </div>

                {/* Outlink for Trust (E-E-A-T) */}
                <div className="text-left border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    참고 자료
                  </h3>
                  <a
                    href="https://ko.wikipedia.org/wiki/MBTI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-amber-600 hover:text-amber-700 hover:underline"
                  >
                    MBTI 성격 유형 검사란?{" "}
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="text-center mb-8">
              <Link href="/tests/coffee-mbti/test">
                <Button
                  size="lg"
                  className="w-full md:w-auto px-12 py-4 text-lg font-semibold bg-amber-600 hover:bg-amber-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  테스트 시작하기 🚀
                </Button>
              </Link>
              <div className="mt-8 text-sm text-gray-500">
                <p>💡 평소 모습 그대로 답할수록 나에게 가까운 결과가 나와요!</p>
              </div>
            </section>

            <TestExpandedIntro testId="coffee-mbti" />

            <GscLandingBoost
              title="커피 MBTI 테스트로 보는 카페 취향"
              summary="커피 MBTI 테스트는 커피 취향 테스트, 아메리카노 테스트, 라떼 테스트를 찾는 검색 의도에 맞춘 무료 성향 테스트입니다. 좋아하는 커피와 카페에서의 선택 습관을 바탕으로 16가지 커피 유형을 보여줍니다."
              guides={gscGuides}
              relatedLinks={[
                { href: "/tests/cafe-style", label: "카페 스타일 테스트" },
                { href: "/tests/music-taste", label: "음악 취향 테스트" },
                { href: "/tests/morning-coffee", label: "아침 커피 루틴 테스트" },
              ]}
              tone="orange"
            />

            <AnswerEngineSection quizTitle="커피 MBTI 테스트" />

            <LandingConversionSection quizTitle="커피 MBTI 테스트" />

            <RelatedTestsSection testId="coffee-mbti" />

            {/* FAQ Section for AI Bot Optimization */}
            <section className="mt-12">
              <FAQSection faqs={faqs} title="커피 MBTI 테스트 자주 묻는 질문" />
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
