import type { Metadata } from "next";
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils";

export const metadata: Metadata = generateResultRouteMetadata("shortform-habit", "숏폼 습관 테스트");

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
