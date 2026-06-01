import { siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-armonia-border)] bg-[rgba(6,5,8,0.98)] py-10 text-center">
      <div className="divider-ancient mx-auto mb-6 max-w-md px-4">
        <span className="diamond" aria-hidden />
      </div>
      <p className="section-heading text-xs">
        ©{siteConfig.year} {siteConfig.serverName}
      </p>
      <p className="mt-3 text-xs text-[var(--color-armonia-muted)] opacity-70">
        Metin2 este marcă înregistrată a proprietarilor săi. Site neafiliat
        oficial Webzen.
      </p>
    </footer>
  );
}
