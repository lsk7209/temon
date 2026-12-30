import type { Metadata } from "next";
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils";

export const metadata: Metadata = generateResultRouteMetadata("new-year-keyword", "2027 새해 키워드 테스트");

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
