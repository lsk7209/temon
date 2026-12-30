import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { FAQSection } from "@/components/faq-section";
import { AnswerEngineSection } from "@/components/answer-engine-section";
import { AutoGscLandingBoost } from "@/components/gsc-auto-landing-boost";
import { LandingConversionSection } from "@/components/landing-conversion-section";
import { RelatedTestsSection } from "@/components/related-tests-section";
import { TestExpandedIntro } from "@/components/test-expanded-intro";
import {
  generateQuizMetadata,
  generateQuizSchemas,
} from "@/lib/quiz-seo-utils";
import { getTopicQuizFAQs } from "@/lib/quiz-topic-copy";
import { Card, CardContent } from "@/components/ui/card";
import { Train } from "lucide-react";

const shortDescription =
  "출퇴근길 선택으로 알아보는 나의 성격 유형 테스트. 12문항, 3분이면 끝!";
const fullDescription =
  "출퇴근 스타일 테스트로 알아보는 나의 성격! 출근 대중교통·사무실 도착 루틴·퇴근 후 선택 등 일상 속 출퇴근 패턴을 분석해 16가지 유형 중 당신의 통근 캐릭터를 알려드립니다. 재미있는 출퇴근 스타일 테스트를 지금 바로 무료로 시작해보세요.";

export const metadata: Metadata = generateQuizMetadata({
  quizId: "commute-style",
  title: "출퇴근 스타일 테스트",
  shortDescription,
  fullDescription,
  keywords:
    "출퇴근 테스트, 통근 스타일, 직장인 MBTI, 성격 테스트, 심리테스트, 무료 테스트",
  canonical: "/tests/commute-style",
  questionCount: 12,
  duration: "PT3M",
});

const faqs = [...getTopicQuizFAQs("출퇴근 스타일 테스트")];

export default function CommuteStyleIntro() {
  const schemas = generateQuizSchemas({
    quizId: "commute-style",
    title: "출퇴근 스타일 테스트",
    shortDescription,
    fullDescription,
    keywords:
      "출퇴근 테스트, 통근 스타일, 직장인 MBTI, 성격 테스트, 심리테스트, 무료 테스트",
    canonical: "/tests/commute-style",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  });

  return (
    <>
      <JsonLd id="commute-style-quiz-schema" data={schemas.quiz} />
      <JsonLd id="commute-style-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && (
        <JsonLd id="commute-style-faq-schema" data={schemas.faq} />
      )}

      <article className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-violet-50">
        <div className="container max-w-4xl mx-auto px-4 py-16">
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur">
            <CardContent className="p-8 md:p-12 text-center space-y-8">
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center shadow-lg">
                  <Train className="h-12 w-12 text-white" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
                  🚇 출퇴근 스타일 테스트
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  출퇴근길 선택으로 알아보는 16가지 통근 캐릭터
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 py-8">
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-sky-600">12문항</div>
                  <div className="text-sm text-muted-foreground">
                    간단한 질문
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-indigo-600">
                    약 3분
                  </div>
                  <div className="text-sm text-muted-foreground">소요 시간</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-violet-600">
                    16유형
                  </div>
                  <div className="text-sm text-muted-foreground">
                    통근 캐릭터
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-600 hover:to-indigo-600 text-white text-lg px-8 py-6"
                >
                  <Link href="/tests/commute-style/test">테스트 시작하기</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <TestExpandedIntro testId="commute-style" />

          <AutoGscLandingBoost testId="commute-style" />

          <section className="mt-12">
            <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
              <CardContent className="p-8">
                <h2 className="mb-4 text-2xl font-bold">출퇴근길의 작은 선택으로 보는 일하는 날의 나</h2>
                <div className="space-y-4 text-left leading-7 text-slate-700 dark:text-slate-200">
                  <p>출퇴근 스타일 테스트는 집이 회사에서 얼마나 먼지보다 출퇴근길을 보내는 방식을 봅니다. 매일 같은 시간 같은 버스나 지하철을 타는지 날씨와 기분에 따라 길을 바꾸는지, 전날 밤 옷과 가방, 교통카드까지 챙겨 두는지 아침에 일어나서 정하는지, 환승 앱 알림이 울리기 전에 이미 움직이고 있는지가 계획형과 유연형의 차이를 보여 줍니다.</p>
                  <p>대중교통 안에서 가볍게 인사를 나누는지 이어폰을 끼고 조용히 가는지, 사무실에 도착해 동료에게 먼저 인사하는지 자리부터 정리하는지, 엘리베이터에서 상사와 단둘이 있을 때 먼저 말을 거는지는 에너지를 쓰는 방향을 드러냅니다. 버스가 늦어 지각할 때 상황을 정리해 알리는지 사과부터 하는지, 동료가 출퇴근이 힘들다고 하면 다른 길을 알려 주는지 먼저 공감하는지도 함께 봅니다.</p>
                  <p>결과는 12가지 선택을 합쳐 16가지 통근 캐릭터 가운데 하나로 보여 줍니다. 일을 잘하는지 평가하는 테스트가 아니라, 출근 전에 에너지를 덜 쓰는 나만의 루틴을 찾는 데 참고하는 가벼운 생활 테스트입니다.</p>
                </div>
              </CardContent>
            </Card>
          </section>

          <div className="mt-12">
            <AnswerEngineSection quizTitle="출퇴근 스타일 테스트" />
          </div>

          <div className="mt-12">
            <LandingConversionSection quizTitle="출퇴근 스타일 테스트" />
          </div>

          <div className="mt-12">
            <RelatedTestsSection testId="commute-style" />
          </div>

          <section className="mt-12 mb-8">
            <FAQSection
              faqs={faqs}
              title="출퇴근 스타일 테스트 자주 묻는 질문"
            />
          </section>
        </div>
      </article>
    </>
  );
}
