import type { Metadata } from "next";
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils";

export const metadata: Metadata = generateResultRouteMetadata("running-style", "러닝 스타일 테스트");

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
