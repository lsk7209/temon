import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "겨울 제철 즐기기 테스트 진행 - 무료 성격 테스트 | 테몬",
  description:
    "겨울 제철 즐기기 테스트 12문항에 답하고, 겨울을 즐기는 방식으로 나의 겨울 유형을 알아보세요.",
  alternates: {
    canonical: "/tests/winter-season-joy/test",
  },
  openGraph: {
    title: "겨울 제철 즐기기 테스트 진행 - 무료 성격 테스트",
    description: "12문항으로 알아보는 나의 겨울 즐기기 유형.",
    type: "website",
    url: "https://temon.kr/tests/winter-season-joy/test",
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
