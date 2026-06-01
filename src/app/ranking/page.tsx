import type { Metadata } from "next";
import { RankingContent } from "@/components/RankingContent";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Ranking",
  description: `Top jucători ${siteConfig.serverName} — nivel, clasă, regat.`,
};

export default function RankingPage() {
  return <RankingContent />;
}
