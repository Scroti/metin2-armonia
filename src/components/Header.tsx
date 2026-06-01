"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-[var(--color-armonia-border)]/80 bg-[rgba(6,5,8,0.92)] py-2 shadow-[0_4px_24px_rgba(0,0,0,0.6)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-4 shadow-none backdrop-blur-none"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="hidden shrink-0 font-[family-name:var(--font-cinzel)] text-sm font-bold tracking-widest text-[var(--color-armonia-gold-light)] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] md:block"
        >
          ◆ {siteConfig.shortName}
        </Link>

        <button
          type="button"
          className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded border md:hidden ${
            solid
              ? "border-[var(--color-armonia-border)]"
              : "border-white/20 bg-black/30 backdrop-blur-sm"
          }`}
          aria-label="Meniu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span
            className={`block h-0.5 w-5 bg-[var(--color-armonia-gold)] transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-[var(--color-armonia-gold)] transition ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-[var(--color-armonia-gold)] transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>

        <nav
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute left-0 right-0 top-full max-h-[calc(100vh-4rem)] flex-col gap-0 overflow-y-auto border-b border-[var(--color-armonia-border)] bg-[rgba(6,5,8,0.98)] p-2 backdrop-blur-md md:static md:flex md:max-h-none md:flex-1 md:flex-row md:items-center md:justify-center md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none`}
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link px-4 py-3 text-[10px] font-bold tracking-[0.18em] transition md:py-2 ${
                solid
                  ? "text-[var(--color-armonia-text)] hover:text-[var(--color-armonia-gold-light)]"
                  : "text-[var(--color-armonia-text)] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] hover:text-[var(--color-armonia-gold-light)]"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href={siteConfig.links.login} className="btn-gold text-[10px]">
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
