"use client";

import { EtapaCard } from "@/components/blocks/EtapaCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { etapas, etapasSection } from "@/data/event";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/** As três etapas — a informação que decide a inscrição. Três cards, três colunas. */
export function EtapasSection() {
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal], [data-card]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section id="etapas" tone="night">
      <div ref={root}>
        <SectionHeader intro={etapasSection.intro} />
        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          {etapas.map((etapa) => (
            <EtapaCard key={etapa.slug} etapa={etapa} cta={etapasSection.cardCta} />
          ))}
        </div>
      </div>
    </Section>
  );
}
