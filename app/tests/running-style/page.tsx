import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { FAQSection } from "@/components/faq-section";
import { AnswerEngineSection } from "@/components/answer-engine-section";
import { LandingConversionSection } from "@/components/landing-conversion-section";
import { RelatedTestsSection } from "@/components/related-tests-section";
import { TestExpandedIntro } from "@/components/test-expanded-intro";
import {
  generateQuizMetadata,
  generateQuizSchemas,
} from "@/lib/quiz-seo-utils";
import { getTopicQuizFAQs } from "@/lib/quiz-topic-copy";
import { Card, CardContent } from "@/components/ui/card";
import { Footprints } from "lucide-react";

const quizTitle = "러닝 스타일 테스트";
const shortDescription =
  "혼자 뛰는지 크루와 뛰는지, 기록을 보는지 풍경을 보는지로 알아보는 16가지 러닝 유형. 12문항, 약 3분.";
const fullDescription =
  "러닝 스타일 테스트는 러닝을 시작한 계기, 코스와 러닝화를 고르는 기준, 목표를 세우는 방식, 비 오는 날의 선택을 묻습니다. 12문항으로 달리는 방식을 살펴보고 16가지 러닝 유형 가운데 나에게 어울리는 유형과 다음 러닝에 해 보면 좋은 것을 알려 드립니다.";
const keywords =
  "러닝 스타일 테스트, 러닝 테스트, 달리기 테스트, 러닝 크루, 러닝 MBTI, 운동 성향 테스트, 성격 테스트, 무료 테스트";

export const metadata: Metadata = generateQuizMetadata({
  quizId: "running-style",
  title: quizTitle,
  shortDescription,
  fullDescription,
  keywords,
  canonical: "/tests/running-style",
  questionCount: 12,
  duration: "PT3M",
});

const faqs = [...getTopicQuizFAQs(quizTitle)];

export default function RunningStyleIntro() {
  const schemas = generateQuizSchemas({
    quizId: "running-style",
    title: quizTitle,
    shortDescription,
    fullDescription,
    keywords,
    canonical: "/tests/running-style",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  });

  return (
    <>
      <JsonLd id="running-style-quiz-schema" data={schemas.quiz} />
      <JsonLd id="running-style-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="running-style-faq-schema" data={schemas.faq} />}

      <article className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50">
        <div className="container max-w-4xl mx-auto px-4 py-16">
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur">
            <CardContent className="p-8 md:p-12 text-center space-y-8">
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center shadow-lg">
                  <Footprints className="h-12 w-12 text-white" aria-hidden="true" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                  🏃 러닝 스타일 테스트
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  달리는 방식으로 알아보는 나의 러닝 유형
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 py-8">
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-emerald-600">12문항</div>
                  <div className="text-sm text-muted-foreground">러닝 장면 질문</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-green-600">약 3분</div>
                  <div className="text-sm text-muted-foreground">소요 시간</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-lime-600">16가지</div>
                  <div className="text-sm text-muted-foreground">러닝 유형</div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white text-lg px-8 py-6"
                >
                  <Link href="/tests/running-style/test">테스트 시작하기</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <section className="mt-12">
            <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
              <CardContent className="p-8">
                <h2 className="mb-4 text-2xl font-bold">달리는 방식으로 보는 나</h2>
                <div className="space-y-4 text-left leading-7 text-slate-700">
                  <p>
                    요즘 주말 아침 한강이나 공원에 가면 러닝 크루와 혼자 달리는 사람을 쉽게 볼 수 있습니다. 달리기는 운동화 한 켤레면 시작할 수 있지만, 막상 해 보면 사람마다 즐기는 방식이 꽤 다릅니다. 어떤 사람은 기록을 줄이는 재미로, 어떤 사람은 함께 뛰는 사람들 덕분에, 또 어떤 사람은 혼자 생각을 정리하려고 달립니다. 러닝 스타일 테스트는 이런 차이를 12개의 장면으로 살펴봅니다.
                  </p>
                  <p>
                    러닝 크루에 나가는지 이어폰을 끼고 혼자 뛰는지, 익숙한 코스를 고르는지 처음 가는 동네를 달리는지, 목표를 숫자로 정하는지 즐거움으로 정하는지, 훈련표대로 뛰는지 날씨와 기분에 맞춰 뛰는지가 12문항에 나뉘어 담겨 있습니다.
                  </p>
                  <p>
                    결과는 훈련표 성실 러너, 크루 분위기 메이커, 풍경 감상 러너처럼 16가지 러닝 유형 가운데 하나로 나옵니다. 유형마다 잘 어울리는 러닝 장면과 다음 러닝에 해 보면 좋은 것, 조금 조심할 점을 함께 적었습니다. 함께 뛰는 친구와 결과를 비교해 보세요. 이 테스트는 재미로 보는 콘텐츠이며, 운동 처방이나 성격 진단이 아닙니다. 통증이 있거나 처음 운동을 시작한다면 몸 상태를 먼저 살펴 주세요.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <TestExpandedIntro testId="running-style" title={quizTitle} />

          <div className="mt-12">
            <AnswerEngineSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <LandingConversionSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <RelatedTestsSection testId="running-style" />
          </div>

          <section className="mt-12 mb-8">
            <FAQSection faqs={faqs} title="러닝 스타일 테스트 자주 묻는 질문" />
          </section>
        </div>
      </article>
    </>
  );
}
