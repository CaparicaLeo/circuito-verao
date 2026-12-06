"use client";

import { Media } from "@/components/ui/Media";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { manifesto } from "@/data/event";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/**
 * O conceito, no neutro: é a seção de leitura da home (manual 03.2 — o neutro
 * é "respiro e leitura de textos longos"). Texto à esquerda, foto à direita,
 * como o slide 02 do deck.
 */
export function ManifestoSection() {
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section id="conceito" tone="sand">
      <div ref={root} className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionHeader intro={manifesto.intro} />
          <div className="mt-8 flex max-w-2xl flex-col gap-5">
            {manifesto.paragraphs.map((text) => (
              <p key={text} data-reveal className="text-base leading-relaxed text-ink-muted sm:text-lg">
                {text}
              </p>
            ))}
          </div>
          <p data-reveal className="title-sans mt-10 max-w-xl border-l-4 border-accent pl-5 text-lg text-accent-ink sm:text-xl">
            {manifesto.closing}
          </p>
        </div>

        <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-card">
          <Media
            media={manifesto.media}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-full w-full"
            imageClassName="object-[50%_40%]"
            stretch
          />
        </div>
      </div>
    </Section>
  );
}
