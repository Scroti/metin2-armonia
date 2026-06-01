import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { ScrollReveal } from "./ScrollReveal";

const ctas = [
  { href: siteConfig.links.register, label: "Înregistrare", icon: "⚔", delay: "0s" },
  { href: siteConfig.links.installation, label: "Download", icon: "⬇", delay: "0.2s" },
  { href: siteConfig.links.discord, label: "Discord", icon: "◆", delay: "0.4s", external: true },
];

export function CtaStrip() {
  return (
    <section
      id="start"
      className="scroll-mt-0 border-b border-[var(--color-armonia-border)]/50 bg-[var(--color-armonia-bg)] py-10 md:py-12"
    >
      <ScrollReveal className="mx-auto max-w-4xl px-4">
        <p className="mb-6 text-center text-[10px] font-bold tracking-[0.35em] text-[var(--color-armonia-gold)] uppercase">
          ◆ Intră în joc ◆
        </p>
        <div className="panel-ancient corner-ornate grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-3">
          <span className="corner corner-tl" />
          <span className="corner corner-tr" />
          <span className="corner corner-bl" />
          <span className="corner corner-br" />
          {ctas.map((cta) => (
            <Link
              key={cta.label}
              href={cta.href}
              target={cta.external ? "_blank" : undefined}
              rel={cta.external ? "noopener noreferrer" : undefined}
              className="group flex flex-col items-center gap-2 bg-[rgba(8,6,10,0.95)] px-6 py-6 transition hover:bg-[rgba(40,28,16,0.6)] md:py-7"
            >
              <span
                className="cta-icon text-2xl text-[var(--color-armonia-gold-light)]"
                style={{ animationDelay: cta.delay }}
                aria-hidden
              >
                {cta.icon}
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--color-armonia-gold-light)] uppercase group-hover:text-white">
                {cta.label}
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
