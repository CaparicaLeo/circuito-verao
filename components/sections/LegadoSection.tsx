"use client";

import { IconGridBlock } from "@/components/blocks/IconGridBlock";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { legado } from "@/data/event";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

export function LegadoSection() {
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section id="legado" tone="lilac">
      <div ref={root}>
        <SectionHeader intro={legado.intro} />
      </div>
      <IconGridBlock items={legado.items} className="mt-14 lg:mt-20" />
    </Section>
  );
}
