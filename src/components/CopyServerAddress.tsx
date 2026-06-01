"use client";

import { useState } from "react";

type Props = {
  host: string;
  port: number;
};

export function CopyServerAddress({ host, port }: Props) {
  const [copied, setCopied] = useState(false);
  const value = `${host}:${port}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="mt-3 inline-flex items-center gap-2 rounded border border-[var(--color-armonia-border)] bg-[rgba(8,6,10,0.8)] px-4 py-2 font-mono text-sm text-[var(--color-armonia-gold-light)] transition hover:border-[var(--color-armonia-gold)]"
      title="Copiază adresa serverului"
    >
      <span>{value}</span>
      <span className="text-[10px] font-bold tracking-widest text-[var(--color-armonia-muted)] uppercase">
        {copied ? "Copiat!" : "Copiază"}
      </span>
    </button>
  );
}
