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
import { Sparkles } from "lucide-react";

const quizTitle = "2027 새해 키워드 테스트";
const shortDescription =
  "새해를 보내고 싶은 방식으로 나에게 어울리는 2027년 키워드를 받아 보는 테스트. 12문항, 약 3분.";
const fullDescription =
  "2027 새해 키워드 테스트는 새해 첫날을 보내고 싶은 곳, 목표를 세우는 방식, 계획이 흔들릴 때 나를 붙잡는 것을 묻습니다. 12문항으로 새해를 맞는 태도를 살펴보고 16가지 키워드 가운데 나에게 어울리는 한 해의 키워드와 그 키워드를 살리는 작은 실천을 알려 드립니다.";
const keywords =
  "2027 새해 키워드 테스트, 새해 테스트, 2027 테스트, 새해 키워드, 새해 심리테스트, 신년 테스트, 성격 테스트, 무료 테스트";

export const metadata: Metadata = generateQuizMetadata({
  quizId: "new-year-keyword",
  title: quizTitle,
  shortDescription,
  fullDescription,
  keywords,
  canonical: "/tests/new-year-keyword",
  questionCount: 12,
  duration: "PT3M",
});

const faqs = [...getTopicQuizFAQs(quizTitle)];

export default function NewYearKeywordIntro() {
  const schemas = generateQuizSchemas({
    quizId: "new-year-keyword",
    title: quizTitle,
    shortDescription,
    fullDescription,
    keywords,
    canonical: "/tests/new-year-keyword",
    questionCount: 12,
    duration: "PT3M",
    faqs,
  });

  return (
    <>
      <JsonLd id="new-year-keyword-quiz-schema" data={schemas.quiz} />
      <JsonLd id="new-year-keyword-breadcrumb-schema" data={schemas.breadcrumb} />
      {schemas.faq && <JsonLd id="new-year-keyword-faq-schema" data={schemas.faq} />}

      <article className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-violet-50">
        <div className="container max-w-4xl mx-auto px-4 py-16">
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur">
            <CardContent className="p-8 md:p-12 text-center space-y-8">
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg">
                  <Sparkles className="h-12 w-12 text-white" aria-hidden="true" />
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  ✨ 2027 새해 키워드 테스트
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  새해를 맞는 방식으로 고르는 나만의 한 해 키워드
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 py-8">
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-indigo-600">12문항</div>
                  <div className="text-sm text-muted-foreground">새해 맞이 질문</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-violet-600">약 3분</div>
                  <div className="text-sm text-muted-foreground">소요 시간</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-sky-600">16가지</div>
                  <div className="text-sm text-muted-foreground">새해 키워드</div>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white text-lg px-8 py-6"
                >
                  <Link href="/tests/new-year-keyword/test">테스트 시작하기</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <section className="mt-12">
            <Card className="border-0 bg-white/80 shadow-xl backdrop-blur">
              <CardContent className="p-8">
                <h2 className="mb-4 text-2xl font-bold">새해를 맞는 방식으로 고르는 키워드</h2>
                <div className="space-y-4 text-left leading-7 text-slate-700">
                  <p>
                    새해 목표는 거창하게 세울수록 금방 흐려지기 쉽습니다. 2027 새해 키워드 테스트는 목표 목록 대신 한 해를 이끌 한 단어를 찾아 줍니다. 1월 1일 0시를 어디서 맞고 싶은지, 새 다이어리를 펼치면 무엇부터 적는지, 계획이 흔들리는 날 무엇이 나를 붙잡는지처럼 새해를 시작하는 장면을 묻습니다.
                  </p>
                  <p>
                    사람들과 함께 다짐을 나누는지 혼자 조용히 지키는지, 목표를 숫자로 세우는지 방향으로 세우는지, 기록에서 힘을 얻는지 응원에서 힘을 얻는지, 1월 첫 주를 새 루틴으로 시작하는지 천천히 분위기를 보며 시작하는지가 12문항에 나뉘어 담겨 있습니다.
                  </p>
                  <p>
                    결과는 단단한 기본기의 해, 나를 돌보는 해, 새로운 문을 여는 해처럼 16가지 키워드 가운데 하나로 나옵니다. 키워드마다 올해 기다려질 순간과 그 키워드를 살리는 작은 실천, 조금 조심할 점을 함께 적었습니다. 가족이나 친구와 서로의 키워드를 나누며 새해 인사를 건네 보세요. 이 테스트는 재미로 보는 콘텐츠이며 운세나 성격 진단이 아닙니다.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          <TestExpandedIntro testId="new-year-keyword" title={quizTitle} />

          <div className="mt-12">
            <AnswerEngineSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <LandingConversionSection quizTitle={quizTitle} />
          </div>

          <div className="mt-12">
            <RelatedTestsSection testId="new-year-keyword" />
          </div>

          <section className="mt-12 mb-8">
            <FAQSection faqs={faqs} title="2027 새해 키워드 테스트 자주 묻는 질문" />
          </section>
        </div>
      </article>
    </>
  );
}
