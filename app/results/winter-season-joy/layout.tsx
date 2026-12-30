import type { Metadata } from "next";
import { generateResultRouteMetadata } from "@/lib/quiz-seo-utils";

export const metadata: Metadata = generateResultRouteMetadata("winter-season-joy", "겨울 제철 즐기기 테스트");

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}
