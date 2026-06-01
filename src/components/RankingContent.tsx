import Link from "next/link";
import { getRanking } from "@/lib/api/services/ranking";
import { siteConfig } from "@/lib/config";
import { AncientDivider } from "./AncientDivider";
import { MockBadge } from "./MockBadge";
import { PageShell } from "./PageShell";
import { ScrollReveal } from "./ScrollReveal";

const empireColors: Record<string, string> = {
  Shinsoo: "text-red-400",
  Chunjo: "text-yellow-400",
  Jinno: "text-blue-400",
};

export async function RankingContent() {
  const result = await getRanking("level");

  return (
    <PageShell
      eyebrow="◆ Clasament ◆"
      title="Ranking"
      description="Top jucători după nivel — date actualizate periodic."
      maxWidth="3xl"
    >
      {result.ok && result.mock && (
        <ScrollReveal className="mt-8 flex justify-center">
          <MockBadge />
        </ScrollReveal>
      )}

      {!result.ok ? (
        <ScrollReveal className="mt-10">
          <p className="panel-ancient p-6 text-center text-sm text-[var(--color-armonia-muted)]">
            {result.error}
          </p>
        </ScrollReveal>
      ) : (
        <ScrollReveal className="mt-10">
          <div className="panel-ancient corner-ornate relative overflow-hidden">
            <span className="corner corner-tl" />
            <span className="corner corner-tr" />
            <span className="corner corner-bl" />
            <span className="corner corner-br" />
            <div className="overflow-x-auto">
              <table className="ranking-table w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr>
                    <th className="w-12">#</th>
                    <th>Nume</th>
                    <th className="w-16 text-center">Lv</th>
                    <th>Clasă</th>
                    <th>Regat</th>
                    <th>Guild</th>
                  </tr>
                </thead>
                <tbody>
                  {result.data.players.map((row) => (
                    <tr key={row.rank}>
                      <td>
                        <span
                          className={
                            row.rank <= 3
                              ? "font-bold text-[var(--color-armonia-gold-light)]"
                              : "text-[var(--color-armonia-muted)]"
                          }
                        >
                          {row.rank}
                        </span>
                      </td>
                      <td className="font-medium text-[var(--color-armonia-text)]">
                        {row.name}
                      </td>
                      <td className="text-center font-bold text-[var(--color-armonia-gold-light)]">
                        {row.level}
                      </td>
                      <td className="text-[var(--color-armonia-muted)]">
                        {row.job}
                      </td>
                      <td
                        className={
                          empireColors[row.empire] ?? "text-[var(--color-armonia-muted)]"
                        }
                      >
                        {row.empire}
                      </td>
                      <td className="text-[var(--color-armonia-muted)]">
                        {row.guild ?? "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-[var(--color-armonia-border)]/40 px-4 py-3 text-center text-[10px] text-[var(--color-armonia-muted)]">
              Ultima actualizare:{" "}
              {new Date(result.data.updatedAt).toLocaleString("ro-RO")}
            </p>
          </div>
        </ScrollReveal>
      )}

      <ScrollReveal className="mt-12">
        <AncientDivider label="Mai mult" />
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link href={siteConfig.links.register} className="btn-gold text-[10px]">
            Înregistrare
          </Link>
          <Link
            href={siteConfig.links.installation}
            className="btn-outline-gold text-[10px]"
          >
            Download client
          </Link>
        </div>
      </ScrollReveal>
    </PageShell>
  );
}
