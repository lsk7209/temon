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
import { Snowflake } from "lucide-react";

const quizTitle = "겨울 제철 즐기기 테스트";
const shortDescription =
  "첫눈, 붕어빵, 이불 속 귤처럼 겨울을 즐기는 방식으로 알아보는 16가지 겨울 유형. 12문항, 약 3분.";
const fullDescription =
  "겨울 제철 즐기기 테스트는 첫눈 예보를 봤을 때의 반응, 겨울 주말을 보내는 방식, 겨울 간식과 여행지를 고르는 기준을 묻습니다. 12문항으로 겨울을 즐기는 방식을 살펴보고 16가지 겨울 유형 가운데 나에게 어울리는 유형과 이번 겨울에 해 보면 좋은 것을 알려 드립니다.";
const keywords =
  "겨울 제철 즐기기 테스트, 겨울 테스트, 겨울 심리테스트, 제철 테스트, 붕어빵 테스트, 겨울 취향 테스트, 성격 테스트, 무료 테스트";

export const metadata: Metadata = generateQuizMetadata({
  quizId: "winter-season-joy",
  title: quizTitle,
  shortDescription,
  fullDescription,
  keywords,
  canonical: "/tests/winter-season-joy",
  questionCount: 12,
  duration: "PT3M",
});

const faqs = [...getTopicQuizFAQs(quizTitle)];

export default function WinterSeasonJoyIntro() {
  const schemas = generateQuizSchemas({
    quizId: "winter-season-joy",
    title: quizTitle,
    shortDescription,
    fullDescription,
    keywords,
    canonical: "/tests/winter-season-joy",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  });

  return (
    <>
      <JsonLd id="winter-season-joy-quiz-schema" data={schemas.quiz} />
      <JsonLd id="winter-season-joy-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="winter-season-joy-faq-schema" data={schemas.faq} />}

      <article className="min-h-screen bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-50">
        <div className="container max-w-4xl mx-auto px-4 py-16">
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur">
            <CardContent className="p-8 md:p-12 text-center space-y-8">
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center shadow-lg">
                  <Snowflake className="h-12 w-12 text-white" aria-hidden="true" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
                  ❄️ 겨울 제철 즐기기 테스트
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  첫눈과 붕어빵으로 알아보는 나의 겨울 유형
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 py-8">
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-sky-600">12문항</div>
                  <div className="text-sm text-muted-foreground">겨울 장면 질문</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-blue-600">약 3분</div>
                  <div className="text-sm text-muted-foreground">소요 시간</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-cyan-600">16가지</div>
                  <div className="text-sm text-muted-foreground">겨울 유형</div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-sky-500 to-blue-500 hover:from-sky-600 hover:to-blue-600 text-white text-lg px-8 py-6"
                >
                  <Link href="/tests/winter-season-joy/test">테스트 시작하기</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <section className="mt-12">
            <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
              <CardContent className="p-8">
                <h2 className="mb-4 text-2xl font-bold">겨울을 즐기는 방식으로 보는 나</h2>
                <div className="space-y-4 text-left leading-7 text-slate-700">
                  <p>
                    겨울은 추워서 움츠러드는 계절이지만, 이때만 즐길 수 있는 것도 많습니다. 첫눈, 붕어빵과 군고구마, 이불 속에서 까먹는 귤, 겨울 축제와 스키장처럼요. 요즘은 계절마다 그때만 즐길 수 있는 것을 챙기는 사람이 늘었는데, 같은 겨울이라도 즐기는 방식은 사람마다 꽤 다릅니다. 겨울 제철 즐기기 테스트는 이런 겨울 장면 12개를 고르게 합니다.
                  </p>
                  <p>
                    첫눈 소식에 친구를 부르는지 창가에서 혼자 기다리는지, 늘 먹던 맛을 고르는지 겨울 신메뉴부터 먹어 보는지, 추위를 따뜻함과 실속으로 이겨 내는지 기분으로 이겨 내는지, 겨울에 할 일을 미리 적어 두는지 생각날 때 바로 하는지가 12문항에 나뉘어 담겨 있습니다.
                  </p>
                  <p>
                    결과는 겨울 준비 완료형, 이불 속 몽상형, 눈밭 돌격형처럼 16가지 겨울 유형 가운데 하나로 나옵니다. 유형마다 잘 어울리는 겨울 장면과 이번 겨울에 해 보면 좋은 것, 조금 조심할 점을 함께 적었습니다. 친구와 결과를 나누고 이번 겨울에 같이 할 일을 하나 정해 보세요. 이 테스트는 재미로 보는 콘텐츠이며 성격을 진단하지 않습니다.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <TestExpandedIntro testId="winter-season-joy" title={quizTitle} />

          <div className="mt-12">
            <AnswerEngineSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <LandingConversionSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <RelatedTestsSection testId="winter-season-joy" />
          </div>

          <section className="mt-12 mb-8">
            <FAQSection faqs={faqs} title="겨울 제철 즐기기 테스트 자주 묻는 질문" />
          </section>
        </div>
      </article>
    </>
  );
}
