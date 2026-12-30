import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "숏폼 습관 테스트 진행 - 무료 성격 테스트 | 테몬",
  description:
    "숏폼 습관 테스트 12문항에 답하고, 짧은 영상을 보는 방식으로 나의 숏폼 습관 유형을 알아보세요.",
  alternates: {
    canonical: "/tests/shortform-habit/test",
  },
  openGraph: {
    title: "숏폼 습관 테스트 진행 - 무료 성격 테스트",
    description: "12문항으로 알아보는 나의 숏폼 습관 유형.",
    type: "website",
    url: "https://temon.kr/tests/shortform-habit/test",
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
