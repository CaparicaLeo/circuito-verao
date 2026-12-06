"use client";

import { CTAButton } from "@/components/ui/CTAButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { etapaCta, etapaDateLabel, event } from "@/data/event";
import type { Etapa } from "@/data/types";
import { parallax } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/**
 * Hero da etapa: a foto da cidade inteira, o nome em cartaz e as três
 * respostas de quem chega por anúncio — quando, quanto (distâncias) e onde.
 * O que não foi confirmado aparece como tal ("data a definir", "local a
 * confirmar"), nunca como palpite.
 */
export function EtapaHero({ etapa }: { etapa: Etapa }) {
  const cta = etapaCta(etapa);

  const root = useGsapScroll<HTMLElement>(({ scope, prefersReducedMotion, gsap }) => {
    parallax(scope.querySelector("[data-hero-media]"), { prefersReducedMotion, trigger: scope, strength: 10 });
    if (prefersReducedMotion) return;
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from("[data-hero-fade]", { opacity: 0, y: 20, duration: 0.8, stagger: 0.08 });
  });

  const chips = [
    { icon: "calendar", text: etapaDateLabel(etapa) },
    { icon: "run", text: etapa.distances.join(" · ") },
    { icon: "pin", text: etapa.venue ? `${etapa.venue} · ${etapa.city}` : `${etapa.city} - PR · local a confirmar` },
  ];

  return (
    <section
      ref={root}
      className="tone-night relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-surface pt-28 text-ink"
    >
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <div data-hero-media className="absolute inset-x-0 -top-[6%] h-[112%]">
          <Media media={etapa.media} preload sizes="100vw" className="h-full w-full bg-transparent" stretch />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-surface from-15% via-surface/75 via-50% to-surface/20" />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-surface/70 to-transparent" />
      </div>

      <div className="container-page pb-14 lg:pb-20">
        <Eyebrow data-hero-fade className="w-fit">
          {event.name} · Etapa {etapa.number}
        </Eyebrow>

        <h1 data-hero-fade className="headline mt-6 text-[clamp(3rem,11vw,8rem)]">
          {etapa.name}
        </h1>

        <p data-hero-fade className="title-sans mt-6 max-w-2xl text-lg text-accent-ink sm:text-xl">
          {etapa.tagline}
        </p>

        <ul data-hero-fade className="mt-8 flex flex-wrap gap-3">
          {chips.map((chip) => (
            <li key={chip.icon} className="flex items-center gap-3 rounded-control border border-line-strong bg-surface/40 px-4 py-3 backdrop-blur-sm">
              <Icon name={chip.icon} className="size-5 shrink-0 text-accent-ink" />
              <span className="label-condensed text-xs text-ink">{chip.text}</span>
            </li>
          ))}
        </ul>

        <div data-hero-fade className="mt-9 flex flex-col items-start gap-3">
          <CTAButton href={cta.href} pulse animateIn={false}>
            {cta.label}
          </CTAButton>
          {cta.note ? <p className="max-w-md text-xs leading-relaxed text-ink-muted">{cta.note}</p> : null}
        </div>
      </div>
    </section>
  );
}
