import Link from "next/link";
import { siteConfig } from "@/lib/config";

type Props = {
  title: string;
  description?: string;
};

export function PlaceholderPage({ title, description }: Props) {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-16 pt-28 text-center">
      <h1
        className="font-[family-name:var(--font-cinzel)] text-3xl font-bold text-[var(--color-armonia-gold-light)]"
        style={{ fontFamily: "var(--font-cinzel), Cinzel, serif" }}
      >
        {title}
      </h1>
      {description && (
        <p className="mt-4 text-[var(--color-armonia-muted)]">{description}</p>
      )}
      <p className="mt-6 text-sm text-[var(--color-armonia-muted)]">
        Pagină în construcție — conectează aici sistemul tău (register, shop,
        ranking).
      </p>
      <Link href="/" className="btn-gold mt-8 inline-flex">
        Înapoi acasă
      </Link>
      <p className="mt-8 text-xs opacity-60">{siteConfig.serverName}</p>
    </div>
  );
}
