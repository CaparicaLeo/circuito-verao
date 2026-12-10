"use client";

import Image from "next/image";

import { EtapaCard } from "@/components/blocks/EtapaCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { etapaPage, etapas, etapasSection } from "@/data/event";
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
        {/* Título à esquerda, a camisa oficial à direita; no celular a camisa
            desce para baixo do texto, menor, para não empurrar o card. */}
        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr] lg:gap-16">
          <SectionHeader intro={etapasSection.intro} />
          <div data-reveal className="relative mx-auto w-full max-w-[16rem] sm:max-w-xs lg:max-w-sm">
            {/* Halo amarelo atrás da camisa: separa o amarelo do roxo. */}
            <div aria-hidden className="absolute inset-[12%] rounded-full bg-accent/25 blur-3xl" />
            <Image
              src={etapasSection.shirt.src}
              alt={etapasSection.shirt.alt}
              width={etapasSection.shirt.width}
              height={etapasSection.shirt.height}
              sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, 16rem"
              className="relative h-auto w-full -rotate-3 drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
        <div className={cn("mt-14 grid gap-6 lg:mt-20", etapas.length > 1 && "lg:grid-cols-3")}>
          {etapas.map((etapa) => (
            <EtapaCard key={etapa.slug} etapa={etapa} cta={etapasSection.cardCta} wide={etapas.length === 1} />
          ))}
        </div>

        {/* Os percursos ficam fora do card: ele já é um link inteiro, e link
            dentro de link é HTML inválido. Mesmos dados da página da etapa. */}
        <div data-reveal className="mt-6 flex flex-col gap-4 rounded-card border border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="label-condensed text-[0.7rem] text-accent-ink">{etapasSection.routesLabel}</p>
          <ul className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            {etapaPage.races.map((race) =>
              race.link ? (
                <li key={race.id}>
                  <a
                    href={race.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-condensed inline-flex w-full items-center justify-between gap-4 rounded-control border border-line-strong px-5 py-3 text-xs text-ink transition-colors hover:border-accent hover:text-accent-ink sm:w-auto"
                  >
                    <span>
                      <span className="text-accent-ink">{race.badge}</span> · {race.title}
                    </span>
                    <span className="sr-only"> (abre o Strava em nova aba)</span>
                    <span aria-hidden>↗</span>
                  </a>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </div>
    </Section>
  );
}
