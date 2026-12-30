"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ShareButtons } from "@/components/share-buttons";
import { StaticResultEnhancements } from "@/components/static-result-enhancements";
import { NEW_YEAR_KEYWORD_RESULTS } from "@/lib/data/new-year-keyword-results";

function ResultList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="font-semibold mb-2">{title}</h3>
      <ul className="list-disc pl-5 space-y-1 text-gray-700">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function ResultContent() {
  const searchParams = useSearchParams();
  const mbti = (searchParams.get("type") || "ISTJ").toUpperCase();
  const result = NEW_YEAR_KEYWORD_RESULTS[mbti] || NEW_YEAR_KEYWORD_RESULTS.ISTJ;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-violet-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <Card id="result-main" className="border-0 shadow-xl bg-white/90 backdrop-blur">
          <CardHeader className="text-center space-y-3">
            <Badge className="mx-auto bg-gradient-to-r from-indigo-500 to-violet-500 text-white">
              {result.mbti}
            </Badge>
            <p className="text-sm font-semibold text-indigo-700">나의 2027 키워드</p>
            <h1 className="text-3xl md:text-4xl font-bold">✨ {result.name}</h1>
            <p className="text-lg text-gray-600">{result.summary}</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <section>
              <h3 className="font-semibold mb-3">🔑 이 키워드를 이끄는 힘</h3>
              <div className="flex flex-wrap gap-2">
                {result.traits.map((trait) => (
                  <Badge key={trait} variant="secondary">
                    {trait}
                  </Badge>
                ))}
              </div>
            </section>

            <ResultList title="🌅 올해 이런 순간이 기다려요" items={result.scenes} />
            <ResultList title="🗓️ 키워드를 살리는 작은 실천" items={result.nextYear} />
            <ResultList title="⚠️ 조금 조심할 점" items={result.caution} />

            <section className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div>
                <p className="text-sm font-semibold text-gray-500 mb-1">새해를 함께 시작하기 좋은 유형</p>
                <p className="text-lg font-bold text-indigo-600">{result.goodMatch.join(", ")}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500 mb-1">서로 속도를 맞추면 좋은 유형</p>
                <p className="text-lg font-bold text-rose-600">{result.differentPace.join(", ")}</p>
              </div>
            </section>
          </CardContent>
        </Card>

        <ShareButtons
          testId="new-year-keyword"
          testPath="/tests/new-year-keyword"
          resultType={result.mbti}
          title={`나의 2027 새해 키워드: ${result.name}`}
          description={result.summary}
        />

        <div className="flex gap-3 justify-center pt-4">
          <Button asChild variant="outline">
            <Link href="/tests/new-year-keyword">
              <RotateCcw className="w-4 h-4 mr-2" />
              다시 테스트
            </Link>
          </Button>
          <Button asChild>
            <Link href="/tests">다른 테스트 보기</Link>
          </Button>
        </div>

        <StaticResultEnhancements
          testId="new-year-keyword"
          quizTitle="2027 새해 키워드 테스트"
          resultName={result.name}
          showToc
        />
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={null}>
      <ResultContent />
    </Suspense>
  );
}
