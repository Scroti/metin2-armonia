"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api/client";
import { siteConfig } from "@/lib/config";
import { FormAlert } from "./FormAlert";
import { MockBadge } from "./MockBadge";
import { PageShell } from "./PageShell";
import { ScrollReveal } from "./ScrollReveal";

export function RegisterForm() {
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

    const result = await api.register({
      username: String(data.get("username") ?? ""),
      password: String(data.get("password") ?? ""),
      passwordConfirm: String(data.get("passwordConfirm") ?? ""),
      email: String(data.get("email") ?? "") || undefined,
      acceptTerms: data.get("acceptTerms") === "on",
    });

    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setSuccess(
      result.message ??
        `Contul „${result.data.username}” a fost creat. Te poți loga în client.`
    );
    setShowMock(Boolean(result.mock));
    form.reset();
  }

  return (
    <PageShell
      eyebrow="◆ Cont jucător ◆"
      title="Înregistrare"
      description={`Creează contul tău pe ${siteConfig.serverName} și intră în joc cu clientul oficial.`}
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
              minLength={4}
              maxLength={16}
              pattern="[a-zA-Z0-9_]{4,16}"
              className="input-ancient"
              placeholder="ex. WarriorKing"
            />
            <p className="form-hint">4–16 caractere: litere, cifre, _</p>
          </div>

          <div>
            <label htmlFor="email" className="form-label">
              Email <span className="text-[var(--color-armonia-muted)]">(opțional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className="input-ancient"
              placeholder="pentru recuperare cont"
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
              autoComplete="new-password"
              required
              minLength={6}
              maxLength={32}
              className="input-ancient"
            />
          </div>

          <div>
            <label htmlFor="passwordConfirm" className="form-label">
              Confirmă parola
            </label>
            <input
              id="passwordConfirm"
              name="passwordConfirm"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              maxLength={32}
              className="input-ancient"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 text-xs text-[var(--color-armonia-muted)]">
            <input
              name="acceptTerms"
              type="checkbox"
              required
              className="mt-0.5 accent-[var(--color-armonia-gold)]"
            />
            <span>
              Accept regulamentul serverului și termenii de utilizare.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold w-full disabled:opacity-50"
          >
            {loading ? "Se creează contul…" : "Creează cont"}
          </button>

          <p className="text-center text-xs text-[var(--color-armonia-muted)]">
            Ai deja cont?{" "}
            <Link
              href={siteConfig.links.login}
              className="font-bold text-[var(--color-armonia-gold-light)] hover:underline"
            >
              Autentificare
            </Link>
          </p>
        </form>
      </ScrollReveal>

      <ScrollReveal className="mt-8">
        <div className="panel-ancient p-4 text-center text-xs text-[var(--color-armonia-muted)]">
          <p className="font-bold tracking-widest text-[var(--color-armonia-gold)] uppercase">
            Pasul următor
          </p>
          <p className="mt-2">
            După înregistrare,{" "}
            <Link
              href={siteConfig.links.installation}
              className="text-[var(--color-armonia-gold-light)] hover:underline"
            >
              descarcă clientul
            </Link>{" "}
            și loghează-te în joc.
          </p>
        </div>
      </ScrollReveal>
    </PageShell>
  );
}
