import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  maxWidth?: "md" | "lg" | "3xl";
};

const widths = {
  md: "max-w-md",
  lg: "max-w-lg",
  "3xl": "max-w-3xl",
} as const;

export function PageShell({
  eyebrow = "◆ Metin2 Armonia ◆",
  title,
  description,
  children,
  maxWidth = "md",
}: Props) {
  return (
    <div className={`mx-auto ${widths[maxWidth]} px-4 pb-20 pt-28 md:pb-24`}>
      <header className="text-center">
        <p className="text-[10px] font-bold tracking-[0.35em] text-[var(--color-armonia-gold)] uppercase">
          {eyebrow}
        </p>
        <h1
          className="title-ancient mt-3 text-3xl md:text-4xl"
          style={{ fontFamily: "var(--font-cinzel), Cinzel, serif" }}
        >
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-4 max-w-lg text-sm text-[var(--color-armonia-muted)]">
            {description}
          </p>
        )}
      </header>
      {children}
    </div>
  );
}
