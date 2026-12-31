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
import { Trophy } from "lucide-react";

const quizTitle = "2026 올해의 상장 테스트";
const shortDescription =
  "한 해를 보낸 방식으로 나에게 어울리는 상장을 받아 보는 연말 테스트. 12문항, 약 3분.";
const fullDescription =
  "2026 올해의 상장 테스트는 올해 가장 기억에 남는 주말, 지친 날 나를 일으킨 방법, 12월 달력을 채우는 방식 같은 장면을 묻습니다. 12문항으로 한 해를 보낸 방식을 살펴보고 16가지 상장 가운데 나에게 어울리는 상장과 내년에 챙기면 좋은 것을 알려 드립니다.";
const keywords =
  "2026 올해의 상장 테스트, 올해의 상장 테스트, 연말 결산 테스트, 연말 테스트, 한 해 돌아보기, 연말 심리테스트, 성격 테스트, 무료 테스트";

export const metadata: Metadata = generateQuizMetadata({
  quizId: "year-end-award",
  title: quizTitle,
  shortDescription,
  fullDescription,
  keywords,
  canonical: "/tests/year-end-award",
  questionCount: 12,
  duration: "PT3M",
});

const faqs = [...getTopicQuizFAQs(quizTitle)];

export default function YearEndAwardIntro() {
  const schemas = generateQuizSchemas({
    quizId: "year-end-award",
    title: quizTitle,
    shortDescription,
    fullDescription,
    keywords,
    canonical: "/tests/year-end-award",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  });

  return (
    <>
      <JsonLd id="year-end-award-quiz-schema" data={schemas.quiz} />
      <JsonLd id="year-end-award-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="year-end-award-faq-schema" data={schemas.faq} />}

      <article className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
        <div className="container max-w-4xl mx-auto px-4 py-16">
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur">
            <CardContent className="p-8 md:p-12 text-center space-y-8">
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                  <Trophy className="h-12 w-12 text-white" aria-hidden="true" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  🏆 2026 올해의 상장 테스트
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  한 해를 보낸 방식으로 받는 16가지 연말 상장
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 py-8">
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-amber-600">12문항</div>
                  <div className="text-sm text-muted-foreground">한 해 돌아보기 질문</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-orange-600">약 3분</div>
                  <div className="text-sm text-muted-foreground">소요 시간</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-rose-600">16가지</div>
                  <div className="text-sm text-muted-foreground">연말 상장</div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-lg px-8 py-6"
                >
                  <Link href="/tests/year-end-award/test">테스트 시작하기</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <section className="mt-12">
            <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
              <CardContent className="p-8">
                <h2 className="mb-4 text-2xl font-bold">한 해를 보낸 방식으로 받는 상장</h2>
                <div className="space-y-4 text-left leading-7 text-slate-700">
                  <p>
                    연말이 되면 올해 무엇을 이루었는지보다 어떻게 버텼고 무엇이 좋았는지가 더 오래 남습니다. 2026 올해의 상장 테스트는 성과를 세는 대신 한 해의 장면을 떠올리게 합니다. 가장 기억에 남는 주말, 지친 날 나를 다시 일으킨 방법, 연말 모임 초대가 몰릴 때의 선택처럼 누구에게나 있었던 순간을 묻습니다.
                  </p>
                  <p>
                    여럿이 모인 자리에서 힘을 얻었는지 혼자 쉬며 충전했는지, 꾸준한 습관을 뿌듯해하는지 처음 해 본 도전을 뿌듯해하는지, 목표를 숫자로 확인하는지 고맙다는 말에서 보람을 찾는지, 12월 달력을 미리 채우는지 비워 두는지가 12문항에 나뉘어 담겨 있습니다.
                  </p>
                  <p>
                    2026년 한 해를 돌아보는 테스트라서, 새해가 된 뒤에 해도 문항의 올해는 2026년을 떠올리며 답하면 됩니다. 결과는 개근 성실상, 새로운 시도상, 다정한 연결상처럼 16가지 상장 가운데 하나로 나옵니다. 상장마다 올해 자주 있었을 장면과 내년에 챙기면 좋은 것, 조금 조심할 점을 함께 적었습니다. 친구나 가족과 결과를 나누며 서로에게 상장을 건네듯 한 해를 이야기해 보세요. 이 테스트는 재미로 보는 콘텐츠이며 성격을 진단하지 않습니다.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <TestExpandedIntro testId="year-end-award" title={quizTitle} />

          <div className="mt-12">
            <AnswerEngineSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <LandingConversionSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <RelatedTestsSection testId="year-end-award" />
          </div>

          <section className="mt-12 mb-8">
            <FAQSection faqs={faqs} title="2026 올해의 상장 테스트 자주 묻는 질문" />
          </section>
        </div>
      </article>
    </>
  );
}
