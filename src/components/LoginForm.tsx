"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api/client";
import { siteConfig } from "@/lib/config";
import { FormAlert } from "./FormAlert";
import { MockBadge } from "./MockBadge";
import { PageShell } from "./PageShell";
import { ScrollReveal } from "./ScrollReveal";

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showMock, setShowMock] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setShowMock(false);
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    const result = await api.login({
      username: String(data.get("username") ?? ""),
      password: String(data.get("password") ?? ""),
    });

    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setSuccess(
      result.message ??
        `Bine ai venit, ${result.data.username}! Poți intra în client.`
    );
    setShowMock(Boolean(result.mock));
  }

  return (
    <PageShell
      eyebrow="◆ Cont jucător ◆"
      title="Autentificare"
      description="Verifică datele contului înainte de a intra în clientul de joc."
    >
      <ScrollReveal className="mt-10">
        <form
          onSubmit={handleSubmit}
          className="panel-ancient corner-ornate relative space-y-5 p-6 md:p-8"
        >
          <span className="corner corner-tl" />
          <span className="corner corner-tr" />
          <span className="corner corner-bl" />
          <span className="corner corner-br" />

          {error && <FormAlert variant="error">{error}</FormAlert>}
          {success && (
            <div className="space-y-2">
              <FormAlert variant="success">{success}</FormAlert>
              {showMock && <MockBadge />}
            </div>
          )}

          <div className="rounded border border-[var(--color-armonia-border)]/40 bg-[rgba(8,6,10,0.6)] px-4 py-3 text-xs text-[var(--color-armonia-muted)]">
            <p className="font-bold text-[var(--color-armonia-gold)] uppercase tracking-widest">
              Cont demo (test)
            </p>
            <p className="mt-1 font-mono">
              Utilizator: <span className="text-[var(--color-armonia-gold-light)]">demo</span>
              {" · "}
              Parolă: <span className="text-[var(--color-armonia-gold-light)]">demo123</span>
            </p>
          </div>

          <div>
            <label htmlFor="username" className="form-label">
              Nume utilizator
            </label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              className="input-ancient"
            />
          </div>

          <div>
            <label htmlFor="password" className="form-label">
              Parolă
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="input-ancient"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold w-full disabled:opacity-50"
          >
            {loading ? "Se verifică…" : "Autentificare"}
          </button>

          <p className="text-center text-xs text-[var(--color-armonia-muted)]">
            Nu ai cont?{" "}
            <Link
              href={siteConfig.links.register}
              className="font-bold text-[var(--color-armonia-gold-light)] hover:underline"
            >
              Înregistrare
            </Link>
          </p>
        </form>
      </ScrollReveal>

      <ScrollReveal className="mt-8 text-center">
        <Link
          href={siteConfig.links.installation}
          className="text-[10px] font-bold tracking-widest text-[var(--color-armonia-gold-light)] uppercase hover:underline"
        >
          Descarcă clientul →
        </Link>
      </ScrollReveal>
    </PageShell>
  );
}
