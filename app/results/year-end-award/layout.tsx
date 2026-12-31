import type { Metadata } from "next";
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils";

export const metadata: Metadata = generateResultRouteMetadata("year-end-award", "2026 올해의 상장 테스트");

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
