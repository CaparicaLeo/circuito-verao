"use client";

import { EtapaCard } from "@/components/blocks/EtapaCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { etapaPage, etapas, etapasSection } from "@/data/event";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/**
 * As outras etapas: quem chegou por uma cidade descobre o circuito. Com uma
 * etapa só (2027) não há outras, e a seção não aparece.
 */
export function OtherEtapas({ current }: { current: string }) {
  const others = etapas.filter((etapa) => etapa.slug !== current);
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal], [data-card]"), { prefersReducedMotion, trigger: scope });
  });

  if (others.length === 0) return null;

  return (
    <Section tone="lilac">
      <div ref={root}>
        <SectionHeader intro={etapaPage.otherEtapas} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {others.map((etapa) => (
            <EtapaCard key={etapa.slug} etapa={etapa} cta={etapasSection.cardCta} />
          ))}
        </div>
      </div>
    </Section>
  );
}
