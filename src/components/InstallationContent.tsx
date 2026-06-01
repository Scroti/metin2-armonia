import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { AncientDivider } from "@/components/AncientDivider";
import { CopyServerAddress } from "@/components/CopyServerAddress";
import { ScrollReveal } from "@/components/ScrollReveal";

export function InstallationContent() {
  const { download, server } = siteConfig;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-20 pt-28 md:pb-24">
      <header className="text-center">
        <p className="text-[10px] font-bold tracking-[0.35em] text-[var(--color-armonia-gold)] uppercase">
          ◆ Client oficial ◆
        </p>
        <h1
          className="title-ancient mt-3 text-3xl md:text-4xl"
          style={{ fontFamily: "var(--font-cinzel), Cinzel, serif" }}
        >
          Instalare & Download
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm text-[var(--color-armonia-muted)]">
          Descarcă clientul {siteConfig.shortName}, urmează pașii de mai jos și
          intră în joc în câteva minute.
        </p>
      </header>

      <ScrollReveal className="mt-10">
        <section className="panel-ancient corner-ornate relative overflow-hidden p-6 md:p-8">
          <span className="corner corner-tl" />
          <span className="corner corner-tr" />
          <span className="corner corner-bl" />
          <span className="corner corner-br" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,206,209,0.06)_0%,transparent_70%)]" />
          <div className="relative z-10 text-center">
            <dl className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[var(--color-armonia-muted)]">
              <div>
                <dt className="inline font-bold tracking-widest text-[var(--color-armonia-gold)] uppercase">
                  Versiune:{" "}
                </dt>
                <dd className="inline">{download.version}</dd>
              </div>
              <div>
                <dt className="inline font-bold tracking-widest text-[var(--color-armonia-gold)] uppercase">
                  Mărime:{" "}
                </dt>
                <dd className="inline">{download.size}</dd>
              </div>
              <div>
                <dt className="inline font-bold tracking-widest text-[var(--color-armonia-gold)] uppercase">
                  Update:{" "}
                </dt>
                <dd className="inline">{download.updatedAt}</dd>
              </div>
            </dl>

            <a
              href={download.primary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex"
            >
              {download.primary.label}
            </a>

            {download.mirrors.length > 0 && (
              <div className="mt-6">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--color-armonia-muted)] uppercase">
                  Mirror-uri alternative
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-3">
                  {download.mirrors.map((mirror) => (
                    <a
                      key={mirror.href}
                      href={mirror.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-gold text-[10px]"
                    >
                      {mirror.label}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 border-t border-[var(--color-armonia-border)]/50 pt-6">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--color-armonia-gold)] uppercase">
                Adresă server
              </p>
              <CopyServerAddress host={server.host} port={server.port} />
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal className="mt-12">
        <AncientDivider label="Cerințe sistem" />
        <ul className="mt-6 space-y-2 text-sm text-[var(--color-armonia-muted)]">
          {siteConfig.systemRequirements.map((req) => (
            <li key={req} className="flex gap-2">
              <span className="text-[var(--color-armonia-gold)]" aria-hidden>
                ◆
              </span>
              {req}
            </li>
          ))}
        </ul>
      </ScrollReveal>

      <ScrollReveal className="mt-14">
        <AncientDivider label="Pași de instalare" />
        <ol className="mt-8 space-y-4">
          {siteConfig.installSteps.map((step, i) => (
            <li
              key={step.title}
              className="panel-ancient flex gap-4 p-4 md:p-5"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[var(--color-armonia-gold)]/40 bg-[rgba(40,28,16,0.5)] font-[family-name:var(--font-cinzel)] text-sm font-bold text-[var(--color-armonia-gold-light)]"
                aria-hidden
              >
                {i + 1}
              </span>
              <div>
                <h2 className="section-heading text-sm">{step.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-armonia-muted)] md:text-sm">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </ScrollReveal>

      <ScrollReveal className="mt-14">
        <AncientDivider label="Probleme frecvente" />
        <ul className="mt-8 space-y-4">
          {siteConfig.installFaq.map((item) => (
            <li key={item.q} className="panel-ancient p-4 md:p-5">
              <h3 className="text-sm font-bold text-[var(--color-armonia-text)]">
                {item.q}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-armonia-muted)] md:text-sm">
                {item.a}
              </p>
            </li>
          ))}
        </ul>
      </ScrollReveal>

      <ScrollReveal className="mt-14">
        <div className="panel-ancient corner-ornate relative p-6 text-center md:p-8">
          <span className="corner corner-tl" />
          <span className="corner corner-br" />
          <p className="text-sm text-[var(--color-armonia-muted)]">
            Ai nevoie de ajutor suplimentar?
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <Link href={siteConfig.links.register} className="btn-gold text-[10px]">
              Creează cont
            </Link>
            <a
              href={siteConfig.links.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold text-[10px]"
            >
              Discord suport
            </a>
          </div>
          <Link
            href={siteConfig.links.home}
            className="mt-6 inline-block text-[10px] font-bold tracking-widest text-[var(--color-armonia-gold-light)] uppercase hover:underline"
          >
            ← Înapoi acasă
          </Link>
        </div>
      </ScrollReveal>
    </div>
  );
}
