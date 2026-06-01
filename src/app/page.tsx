import { Hero } from "@/components/Hero";
import { CtaStrip } from "@/components/CtaStrip";
import { OpeningBanner } from "@/components/OpeningBanner";
import { StatsBar } from "@/components/StatsBar";
import { FeaturePanel } from "@/components/FeaturePanel";
import { ClassStrip } from "@/components/ClassStrip";
import { ServerHighlights } from "@/components/ServerHighlights";
import { DownloadCta } from "@/components/DownloadCta";
import { DiscordBanner } from "@/components/DiscordBanner";
import { ScrollReveal } from "@/components/ScrollReveal";
import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CtaStrip />
      <OpeningBanner />
      <StatsBar />

      <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
        <FeaturePanel />
      </div>

      <ClassStrip />

      <div className="mx-auto max-w-7xl space-y-14 px-4 pb-20 md:pb-24">
        <ServerHighlights />

        <DownloadCta />

        <ScrollReveal>
          <div className="mx-auto max-w-md">
            <p className="section-heading mb-4 text-center text-xs">
              Comunitate
            </p>
            <DiscordBanner />
            <div className="panel-ancient corner-ornate relative mt-4 p-5 text-center">
              <span className="corner corner-tl" />
              <span className="corner corner-br" />
              <p className="text-xs text-[var(--color-armonia-muted)]">
                Ai nevoie de ajutor la instalare?
              </p>
              <Link
                href={siteConfig.links.installation}
                className="mt-3 inline-block text-xs font-bold tracking-widest text-[var(--color-armonia-gold-light)] uppercase hover:underline"
              >
                Ghid instalare →
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </>
  );
}
