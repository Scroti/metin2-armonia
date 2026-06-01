import { siteConfig } from "@/lib/config";
import { EmberField } from "./EmberField";
import { PlayerCounter } from "./PlayerCounter";
import { HeroBackground } from "./HeroBackground";

export function Hero() {
  return (
    <section
      id="hero"
      className="hero-fullpage relative h-[100dvh] min-h-[100dvh] w-full overflow-hidden"
    >
      <HeroBackground
        imageSrc={siteConfig.images.hero}
        imageAlt="Războinici Metin2 — fundal server Armonia"
        videoSrc={siteConfig.heroVideo}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0808]/60 via-[#060508]/30 to-[var(--color-armonia-bg)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
      <div className="fog-layer" />
      <div className="fog-layer fog-layer-2" />
      <div className="scanlines" />
      <EmberField count={32} />

      <div
        className="spirit-orb left-[15%] top-[40%] h-32 w-32"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="spirit-orb right-[20%] top-[30%] h-24 w-24"
        style={{ animationDelay: "-3s" }}
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pt-20 pb-24 text-center">
        <p className="animate-[fadeIn_1s_ease] text-[10px] font-bold tracking-[0.4em] text-[var(--color-armonia-gold)] uppercase opacity-90 md:text-xs">
          ◆ Regatul se trezește ◆
        </p>

        <h1 className="title-ancient mt-4 text-4xl font-bold tracking-[0.08em] md:text-7xl lg:text-8xl">
          {siteConfig.serverName}
        </h1>

        <p className="mt-4 max-w-lg text-sm tracking-[0.25em] text-[var(--color-armonia-muted)] uppercase md:text-base">
          {siteConfig.tagline}
        </p>

        <div className="panel-ancient corner-ornate relative mt-10 px-10 py-6 md:px-14 md:py-8">
          <span className="corner corner-tl" />
          <span className="corner corner-tr" />
          <span className="corner corner-bl" />
          <span className="corner corner-br" />
          <p className="text-[10px] font-bold tracking-[0.3em] text-[var(--color-armonia-gold)] uppercase">
            Războinici online
          </p>
          <div className="mt-2">
            <PlayerCounter target={siteConfig.activePlayers} />
          </div>
        </div>

        <a
          href="#start"
          className="hero-scroll-hint absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[var(--color-armonia-gold-dim)] transition hover:text-[var(--color-armonia-gold-light)]"
        >
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase">
            Scroll pentru mai mult
          </span>
          <span className="block text-xl animate-bounce" aria-hidden>
            ▼
          </span>
        </a>
      </div>
    </section>
  );
}
