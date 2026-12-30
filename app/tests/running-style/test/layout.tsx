import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "러닝 스타일 테스트 진행 - 무료 성격 테스트 | 테몬",
  description:
    "러닝 스타일 테스트 12문항에 답하고, 달리는 방식으로 나의 러닝 유형을 알아보세요.",
  alternates: {
    canonical: "/tests/running-style/test",
  },
  openGraph: {
    title: "러닝 스타일 테스트 진행 - 무료 성격 테스트",
    description: "12문항으로 알아보는 나의 러닝 유형.",
    type: "website",
    url: "https://temon.kr/tests/running-style/test",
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
