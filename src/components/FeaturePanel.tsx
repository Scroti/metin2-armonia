import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { ScrollReveal } from "./ScrollReveal";

export function FeaturePanel() {
  return (
    <ScrollReveal>
      <section className="panel-ancient corner-ornate relative min-h-[380px] overflow-hidden md:min-h-[440px]">
        <span className="corner corner-tl" />
        <span className="corner corner-tr" />
        <span className="corner corner-bl" />
        <span className="corner corner-br" />

        <Image
          src={siteConfig.images.feature}
          alt="Artwork Metin2 — server Armonia"
          fill
          className="object-cover object-center opacity-35 transition duration-700 hover:scale-105 hover:opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060508] via-[#060508]/80 to-[#060508]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060508]/90 via-transparent to-[#060508]/90" />

        <div className="relative z-10 flex min-h-[380px] flex-col items-center justify-center p-8 text-center md:min-h-[440px] md:p-14">
          <p className="text-[10px] font-bold tracking-[0.35em] text-[var(--color-armonia-red-bright)] uppercase">
            ═══ Leagănul războiului ═══
          </p>
          <h2 className="title-ancient mt-3 text-2xl font-bold md:text-4xl">
            Bine ai venit pe Armonia
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-armonia-muted)] md:text-base">
            Experiență Metin2 classic — rate echilibrate, PvP onest, dungeon-uri
            memorabile și o comunitate care trăiește legenda orientală.
          </p>

          <ul className="mt-10 flex flex-wrap justify-center gap-8 md:gap-12">
            {siteConfig.features.map((f) => (
              <li key={f.label} className="text-center">
                <div className="ring-pulse mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[var(--color-armonia-gold)] bg-[rgba(0,0,0,0.7)] text-xs font-bold tracking-wider text-[var(--color-armonia-gold-light)]">
                  {f.label}
                </div>
                <p className="mt-3 text-xs tracking-widest text-[var(--color-armonia-muted)] uppercase">
                  {f.desc}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href={siteConfig.links.register} className="btn-gold">
              Înregistrare
            </Link>
            <Link href={siteConfig.links.installation} className="btn-outline-gold">
              Download client
            </Link>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
