import { ScrollReveal } from "./ScrollReveal";

const stats = [
  { value: "1-99", label: "Level cap" },
  { value: "Classic", label: "Stil joc" },
  { value: "24/7", label: "Online" },
  { value: "RO/EU", label: "Comunitate" },
];

export function StatsBar() {
  return (
    <ScrollReveal className="border-y border-[var(--color-armonia-border)] bg-[rgba(12,8,10,0.9)] py-6">
      <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-8 px-4 md:gap-16">
        {stats.map((s) => (
          <li key={s.label} className="text-center">
            <p className="title-ancient text-xl font-bold md:text-2xl">{s.value}</p>
            <p className="mt-1 text-[10px] tracking-[0.2em] text-[var(--color-armonia-muted)] uppercase">
              {s.label}
            </p>
          </li>
        ))}
      </ul>
    </ScrollReveal>
  );
}
