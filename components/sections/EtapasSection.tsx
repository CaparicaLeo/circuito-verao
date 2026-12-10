"use client";

import { EtapaCard } from "@/components/blocks/EtapaCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { etapas, etapasSection } from "@/data/event";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";
import { cn } from "@/lib/cn";

/**
 * A(s) etapa(s) — a informação que decide a inscrição. Com uma etapa só (2027),
 * o card ocupa a largura toda, foto ao lado do texto; com mais, um por coluna.
 */
export function EtapasSection() {
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal], [data-card]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section id="etapas" tone="night">
      <div ref={root}>
        <SectionHeader intro={etapasSection.intro} />
        <div className={cn("mt-14 grid gap-6 lg:mt-20", etapas.length > 1 && "lg:grid-cols-3")}>
          {etapas.map((etapa) => (
            <EtapaCard key={etapa.slug} etapa={etapa} cta={etapasSection.cardCta} wide={etapas.length === 1} />
          ))}
        </div>
      </div>
    </Section>
  );
}
