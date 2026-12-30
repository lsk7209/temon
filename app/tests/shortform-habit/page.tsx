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
import { Smartphone } from "lucide-react";

const quizTitle = "숏폼 습관 테스트";
const shortDescription =
  "짧은 영상을 고르고 넘기고 나누는 방식으로 알아보는 16가지 숏폼 습관 유형. 12문항, 약 3분.";
const fullDescription =
  "숏폼 습관 테스트는 재미있는 영상을 봤을 때의 반응, 영상을 넘기는 기준, 시청 시간을 다루는 방식, 숏폼을 줄이기로 했을 때의 선택을 묻습니다. 12문항으로 짧은 영상을 보는 습관을 살펴보고 16가지 유형 가운데 나에게 어울리는 유형과 화면 밖에서 해 보면 좋은 것을 알려 드립니다.";
const keywords =
  "숏폼 습관 테스트, 숏폼 테스트, 쇼츠 습관, 릴스 습관, 디지털 디톡스 테스트, 스마트폰 습관 테스트, 성격 테스트, 무료 테스트";

export const metadata: Metadata = generateQuizMetadata({
  quizId: "shortform-habit",
  title: quizTitle,
  shortDescription,
  fullDescription,
  keywords,
  canonical: "/tests/shortform-habit",
  questionCount: 12,
  duration: "PT3M",
});

const faqs = [...getTopicQuizFAQs(quizTitle)];

export default function ShortformHabitIntro() {
  const schemas = generateQuizSchemas({
    quizId: "shortform-habit",
    title: quizTitle,
    shortDescription,
    fullDescription,
    keywords,
    canonical: "/tests/shortform-habit",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  });

  return (
    <>
      <JsonLd id="shortform-habit-quiz-schema" data={schemas.quiz} />
      <JsonLd id="shortform-habit-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="shortform-habit-faq-schema" data={schemas.faq} />}

      <article className="min-h-screen bg-gradient-to-br from-fuchsia-50 via-purple-50 to-pink-50">
        <div className="container max-w-4xl mx-auto px-4 py-16">
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur">
            <CardContent className="p-8 md:p-12 text-center space-y-8">
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-500 flex items-center justify-center shadow-lg">
                  <Smartphone className="h-12 w-12 text-white" aria-hidden="true" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                  📱 숏폼 습관 테스트
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  짧은 영상을 보는 방식으로 알아보는 나의 숏폼 습관
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 py-8">
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-fuchsia-600">12문항</div>
                  <div className="text-sm text-muted-foreground">숏폼 장면 질문</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-purple-600">약 3분</div>
                  <div className="text-sm text-muted-foreground">소요 시간</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-pink-600">16가지</div>
                  <div className="text-sm text-muted-foreground">숏폼 습관 유형</div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-fuchsia-500 to-purple-500 hover:from-fuchsia-600 hover:to-purple-600 text-white text-lg px-8 py-6"
                >
                  <Link href="/tests/shortform-habit/test">테스트 시작하기</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <section className="mt-12">
            <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
              <CardContent className="p-8">
                <h2 className="mb-4 text-2xl font-bold">짧은 영상을 보는 방식으로 보는 나</h2>
                <div className="space-y-4 text-left leading-7 text-slate-700">
                  <p>
                    출근길 지하철에서, 점심을 먹고 잠깐 쉬는 사이에, 잠들기 전 침대에서 짧은 영상을 넘겨 보는 일은 이제 많은 사람의 일상이 되었습니다. 그런데 같은 숏폼을 봐도 어떤 사람은 바로 친구에게 보내고, 어떤 사람은 조용히 저장해 둡니다. 정보 영상을 골라 보는 사람이 있는가 하면 엉뚱한 상상 영상에 빠지는 사람도 있죠. 숏폼 습관 테스트는 이런 차이를 12개의 장면으로 살펴봅니다.
                  </p>
                  <p>
                    재미있는 영상을 바로 공유하는지 혼자 다시 보는지, 바로 써먹을 정보를 고르는지 처음 보는 세계를 고르는지, 사용 시간을 확인하는지 즐거웠으면 괜찮다고 여기는지, 시청 시간을 미리 정해 두는지 볼 때 보는지가 12문항에 나뉘어 담겨 있습니다.
                  </p>
                  <p>
                    결과는 시간 관리 시청자, 공유 요정, 몰입 상상가처럼 16가지 유형 가운데 하나로 나옵니다. 유형마다 익숙할 장면과 화면 밖에서 해 보면 좋은 것, 조금 조심할 점을 함께 적었습니다. 새해에 스마트폰 사용을 줄여 보고 싶다면 결과의 실천 하나부터 시작해 보세요. 이 테스트는 재미로 보는 콘텐츠이며, 중독 여부를 진단하지 않습니다.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <TestExpandedIntro testId="shortform-habit" title={quizTitle} />

          <div className="mt-12">
            <AnswerEngineSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <LandingConversionSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <RelatedTestsSection testId="shortform-habit" />
          </div>

          <section className="mt-12 mb-8">
            <FAQSection faqs={faqs} title="숏폼 습관 테스트 자주 묻는 질문" />
          </section>
        </div>
      </article>
    </>
  );
}
