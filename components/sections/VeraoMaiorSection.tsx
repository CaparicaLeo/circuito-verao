"use client";

import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SideMedia } from "@/components/ui/SideMedia";
import { veraoMaior } from "@/data/event";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/**
 * Dentro do Verão Maior Paraná (deck, slides 05 e 07): o argumento de que a
 * etapa é um fim de semana de festa, não só uma prova. Foto do pelotão à
 * direita com o roxo dissolvendo sobre ela.
 */
export function VeraoMaiorSection() {
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section id="verao-maior" tone="night" className="overflow-hidden">
      <SideMedia media={veraoMaior.media} objectPosition="object-[50%_35%]" />

      <div ref={root} className="relative lg:w-[48%]">
        <SectionHeader intro={veraoMaior.intro} />

        <div data-reveal className="mt-12 border-t-2 border-line-strong pt-6">
          <p className="poster-number text-[clamp(3.5rem,11vw,7.5rem)] text-accent-ink">
            {veraoMaior.stat.value}
          </p>
          <p className="label-condensed mt-5 text-xs text-ink">{veraoMaior.stat.label}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">{veraoMaior.stat.detail}</p>
        </div>
      </div>
    </Section>
  );
}
