import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { AncientDivider } from "./AncientDivider";
import { ScrollReveal } from "./ScrollReveal";

export function ClassStrip() {
  return (
    <section className="relative py-12 md:py-16">
      <AncientDivider label="Alege-ți destinul" />
      <ScrollReveal variant="stagger" className="mx-auto max-w-7xl px-4">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
          {siteConfig.classes.map((cls) => (
            <li
              key={cls.name}
              className="panel-ancient class-card group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={cls.image}
                alt={`Personaj ${cls.name} Metin2`}
                fill
                className="object-cover object-top transition duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 250px"
              />
              <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 z-[3] p-3 text-center">
                <span className="block text-[10px] tracking-[0.3em] text-[var(--color-armonia-gold)] uppercase opacity-80">
                  Clasa
                </span>
                <span className="section-heading mt-1 block text-sm md:text-base">
                  {cls.name}
                </span>
              </div>
              <div className="absolute inset-0 z-[4] border-2 border-transparent transition group-hover:border-[var(--color-armonia-gold)]" />
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
