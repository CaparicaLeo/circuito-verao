"use client";

import { Timeline } from "@/components/blocks/Timeline";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { weekend } from "@/data/event";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

export function WeekendSection() {
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section id="fim-de-semana" tone="sand">
      <div ref={root}>
        <SectionHeader intro={weekend.intro} />
      </div>
      <Timeline steps={weekend.steps} className="mt-14 lg:mt-20" />
    </Section>
  );
}
