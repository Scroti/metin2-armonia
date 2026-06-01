import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function DiscordBanner() {
  return (
    <Link
      href={siteConfig.links.discord}
      target="_blank"
      rel="noopener noreferrer"
      className="discord-glow panel-ancient group block overflow-hidden transition hover:scale-[1.02]"
    >
      <div className="relative flex items-center gap-5 bg-gradient-to-r from-[#0f0a18] via-[#1a1040] to-[#0d2040] p-5">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#5865F2] text-3xl font-bold text-white shadow-[0_0_30px_rgba(88,101,242,0.6)] transition group-hover:scale-110 group-hover:shadow-[0_0_50px_rgba(88,101,242,0.8)]"
          aria-hidden
        >
          D
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold tracking-[0.25em] text-[#7289da] uppercase">
            ◆ Alianța discord ◆
          </p>
          <p className="mt-1 text-lg font-bold text-white transition group-hover:text-[#aab8ff]">
            Intră în comunitatea {siteConfig.shortName}
          </p>
          <p className="mt-1 text-xs text-[var(--color-armonia-muted)]">
            Evenimente · suport · giveaway-uri live
          </p>
        </div>
        <span
          className="hidden animate-pulse text-3xl text-[var(--color-armonia-gold)] md:block"
          aria-hidden
        >
          ⚔
        </span>
      </div>
    </Link>
  );
}
