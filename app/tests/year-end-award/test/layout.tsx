import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2026 올해의 상장 테스트 진행 - 무료 성격 테스트 | 테몬",
  description:
    "2026 올해의 상장 테스트 12문항에 답하고, 한 해를 보낸 방식으로 나에게 어울리는 상장을 받아 보세요.",
  alternates: {
    canonical: "/tests/year-end-award/test",
  },
  openGraph: {
    title: "2026 올해의 상장 테스트 진행 - 무료 성격 테스트",
    description: "12문항으로 받는 나만의 연말 상장.",
    type: "website",
    url: "https://temon.kr/tests/year-end-award/test",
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
