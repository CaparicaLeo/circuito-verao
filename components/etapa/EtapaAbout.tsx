"use client";

import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { etapaPage } from "@/data/event";
import type { Etapa } from "@/data/types";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/** A cidade da etapa, no neutro de leitura, com o número grande ao lado. */
export function EtapaAbout({ etapa }: { etapa: Etapa }) {
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section tone="sand">
      <div ref={root} className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-20">
        <SectionHeader
          intro={{ eyebrow: `${etapaPage.aboutEyebrow} · ${etapa.city} - PR`, title: etapa.name, description: etapa.description }}
        />
        <p
          data-reveal
          aria-hidden
          className="poster-number hidden text-[clamp(8rem,18vw,16rem)] text-accent-ink/90 lg:block"
        >
          {etapa.number}
        </p>
      </div>
    </Section>
  );
}
