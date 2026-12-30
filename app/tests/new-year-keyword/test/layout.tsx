import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2027 새해 키워드 테스트 진행 - 무료 성격 테스트 | 테몬",
  description:
    "2027 새해 키워드 테스트 12문항에 답하고, 새해를 보내고 싶은 방식으로 나에게 어울리는 올해의 키워드를 받아 보세요.",
  alternates: {
    canonical: "/tests/new-year-keyword/test",
  },
  openGraph: {
    title: "2027 새해 키워드 테스트 진행 - 무료 성격 테스트",
    description: "12문항으로 받는 나만의 2027년 키워드.",
    type: "website",
    url: "https://temon.kr/tests/new-year-keyword/test",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function TestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
