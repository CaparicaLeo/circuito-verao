"use client";

import { CardListBlock } from "@/components/blocks/CardListBlock";
import { CTAButton } from "@/components/ui/CTAButton";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { etapaCta, etapaPage } from "@/data/event";
import type { Etapa } from "@/data/types";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/**
 * As provas da etapa. Sem mapa e sem horário enquanto não forem publicados —
 * a linha "traçado a publicar" diz isso no próprio card.
 */
export function EtapaRaces({ etapa }: { etapa: Etapa }) {
  const cta = etapaCta(etapa);
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section id="provas" tone="night">
      <div ref={root}>
        <SectionHeader intro={etapaPage.racesIntro} />
        <CardListBlock items={etapaPage.races} columns={2} className="mt-14 lg:mt-20" />
        <div data-reveal className="mt-12 flex justify-center">
          <CTAButton href={cta.href} size="lg" animateIn={false}>
            {cta.label}
          </CTAButton>
        </div>
      </div>
    </Section>
  );
}
