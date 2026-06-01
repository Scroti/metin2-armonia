import type { ReactNode } from "react";

type Props = {
  variant: "error" | "success" | "info";
  children: ReactNode;
};

const styles = {
  error:
    "border-[var(--color-armonia-red-bright)]/50 bg-[rgba(107,18,18,0.35)] text-[#f0a0a0]",
  success:
    "border-[var(--color-armonia-jade)]/50 bg-[rgba(26,74,58,0.35)] text-[#a8e6c8]",
  info: "border-[var(--color-armonia-gold)]/40 bg-[rgba(40,28,16,0.5)] text-[var(--color-armonia-muted)]",
};

export function FormAlert({ variant, children }: Props) {
  return (
    <p
      className={`rounded border px-4 py-3 text-sm leading-relaxed ${styles[variant]}`}
      role="alert"
    >
      {children}
    </p>
  );
}
