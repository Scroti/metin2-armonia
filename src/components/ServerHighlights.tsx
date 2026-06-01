import { siteConfig } from "@/lib/config";
import { AncientDivider } from "./AncientDivider";
import { ScrollReveal } from "./ScrollReveal";

export function ServerHighlights() {
  return (
    <section>
      <AncientDivider label="De ce Armonia" />
      <ScrollReveal variant="stagger">
        <ul className="grid gap-4 sm:grid-cols-2">
          {siteConfig.highlights.map((item) => (
            <li
              key={item.title}
              className="panel-ancient highlight-card group p-5 transition"
            >
              <span
                className="highlight-icon text-2xl text-[var(--color-armonia-gold-light)]"
                aria-hidden
              >
                {item.icon}
              </span>
              <h3 className="section-heading mt-3 text-sm">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-armonia-muted)] md:text-sm">
                {item.desc}
              </p>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
