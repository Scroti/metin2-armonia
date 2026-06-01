import { siteConfig } from "@/lib/config";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";

export function OpeningBanner() {
  const { opening, serverStatus } = siteConfig;

  return (
    <ScrollReveal className="mx-auto max-w-7xl px-4 py-6">
      <div
        className={`opening-banner corner-ornate panel-ancient relative overflow-hidden px-6 py-5 text-center md:px-10 ${
          opening.live ? "opening-banner-live" : ""
        }`}
      >
        <span className="corner corner-tl" />
        <span className="corner corner-tr" />
        <span className="corner corner-bl" />
        <span className="corner corner-br" />

        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between md:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span
                className={`server-dot ${serverStatus === "online" ? "server-dot-online" : ""}`}
                aria-hidden
              />
              <span className="text-[10px] font-bold tracking-[0.25em] text-[var(--color-armonia-muted)] uppercase">
                Server {serverStatus === "online" ? "ONLINE" : "MENTENANȚĂ"}
              </span>
            </div>
            <p className="title-ancient mt-2 text-xl md:text-2xl">{opening.label}</p>
            <p className="mt-1 text-sm text-[var(--color-armonia-gold-light)]">
              {opening.date}
            </p>
          </div>
          <Link href={siteConfig.links.register} className="btn-gold shrink-0">
            {opening.live ? "Intră acum" : "Pre-înregistrare"}
          </Link>
        </div>
      </div>
    </ScrollReveal>
  );
}
