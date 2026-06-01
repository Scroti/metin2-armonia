import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { ScrollReveal } from "./ScrollReveal";

export function DownloadCta() {
  return (
    <ScrollReveal>
      <div className="panel-ancient corner-ornate relative overflow-hidden p-8 text-center md:p-12">
        <span className="corner corner-tl" />
        <span className="corner corner-tr" />
        <span className="corner corner-bl" />
        <span className="corner corner-br" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,206,209,0.08)_0%,transparent_70%)]" />
        <div className="relative z-10">
          <p className="text-[10px] font-bold tracking-[0.3em] text-[#00ced1] uppercase">
            ◆ Client oficial ◆
          </p>
          <h2 className="title-ancient mt-3 text-2xl md:text-3xl">
            Descarcă și intră în luptă
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-armonia-muted)]">
            Instalează clientul, creează contul și începe aventura pe{" "}
            {siteConfig.shortName}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href={siteConfig.links.installation} className="btn-gold">
              Download client
            </Link>
            <Link href={siteConfig.links.register} className="btn-outline-gold">
              Creează cont
            </Link>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
