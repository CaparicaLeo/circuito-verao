"use client";

import Image from "next/image";

import { StatGrid } from "@/components/blocks/StatGrid";
import { Timeline } from "@/components/blocks/Timeline";
import { CTAButton } from "@/components/ui/CTAButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Media } from "@/components/ui/Media";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { event } from "@/data/event";
import { temporada2028 } from "@/data/temporada2028";
import { fadeUp, parallax } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/**
 * Seções da página /2028 (ver data/temporada2028.ts). Tons: roxo (hero) ·
 * amarelo (números) · neutro (sedes) · roxo (calendário) · lilás (fecho).
 */

export function Hero2028() {
  const { hero } = temporada2028;
  const root = useGsapScroll<HTMLElement>(({ scope, prefersReducedMotion, gsap }) => {
    parallax(scope.querySelector("[data-hero-media]"), { prefersReducedMotion, trigger: scope, strength: 10 });
    if (prefersReducedMotion) return;
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from("[data-hero-fade]", { opacity: 0, y: 20, duration: 0.8, stagger: 0.08 });
  });

  return (
    <section
      ref={root}
      className="tone-night relative isolate flex min-h-[80svh] flex-col justify-end overflow-hidden bg-surface pt-28 text-ink"
    >
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <div data-hero-media className="absolute inset-x-0 -top-[6%] h-[112%]">
          <Media media={hero.media} preload sizes="100vw" className="h-full w-full bg-transparent" stretch />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-surface from-15% via-surface/75 via-50% to-surface/20" />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-surface/70 to-transparent" />
      </div>

      <div className="container-page pb-14 lg:pb-20">
        <Eyebrow data-hero-fade className="w-fit">
          {hero.eyebrow}
        </Eyebrow>
        <h1 data-hero-fade className="headline mt-6 text-[clamp(3rem,11vw,8rem)]">
          {hero.title}
        </h1>
        <p data-hero-fade className="title-sans mt-6 max-w-2xl text-lg text-accent-ink sm:text-xl">
          {hero.lead}
        </p>
        <div data-hero-fade className="mt-9 flex flex-col items-start gap-3 sm:flex-row">
          <CTAButton href={hero.primary.href} animateIn={false}>
            {hero.primary.label}
          </CTAButton>
          <CTAButton href={hero.secondary.href} variant="outline" animateIn={false}>
            {hero.secondary.label}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

export function Numbers2028() {
  const { numbers } = temporada2028;
  return (
    <Section tone="sun" className="overflow-hidden">
      <Image
        src={event.sun.src.replace("amarelo", "roxo")}
        alt=""
        aria-hidden
        width={event.sun.width}
        height={event.sun.height}
        className="sun-spin pointer-events-none absolute -top-24 -right-24 size-72 opacity-10 sm:size-96 lg:-top-32 lg:-right-32 lg:size-[32rem]"
      />
      <div className="relative">
        <Eyebrow>{numbers.eyebrow}</Eyebrow>
        <StatGrid items={numbers.items} className="mt-10" />
        <p className="mt-10 text-xs text-ink-muted">{numbers.note}</p>
      </div>
    </Section>
  );
}

/**
 * Um card por sede. Não são links (ainda não há página de etapa 2028) e não
 * levam data: a ordem das cidades não foi definida. Sem foto, o card mostra a
 * atmosfera da marca com o sol, em vez de um buraco.
 */
export function Cities2028() {
  const { cities } = temporada2028;
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-card]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section tone="sand">
      <SectionHeader intro={cities.intro} />
      <div ref={root} className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 xl:grid-cols-4">
        {cities.items.map((city) => (
          <article
            key={city.id}
            data-card
            className="flex flex-col overflow-hidden rounded-card border border-line bg-surface-alt"
          >
            <div className="relative aspect-[3/2]">
              <Media media={city.media} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full" stretch />
              {city.media ? null : (
                <div aria-hidden className="tone-night absolute inset-0 grid place-items-center bg-surface">
                  <Image src={event.sun.src} alt="" width={event.sun.width} height={event.sun.height} className="size-16 opacity-60" />
                </div>
              )}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-accent" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <p className="label-condensed text-[0.7rem] text-accent-ink">
                {cities.cardEyebrow} · {city.city}
              </p>
              <h3 className="headline text-2xl sm:text-3xl">{city.name}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{city.tagline}</p>
              {"credit" in city && city.credit ? (
                <a
                  href={city.credit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-2 text-[0.68rem] text-ink-muted underline decoration-line-strong underline-offset-2 hover:text-accent-ink"
                >
                  {city.credit.text}
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Calendar2028() {
  const { calendar } = temporada2028;
  return (
    <Section tone="night">
      <SectionHeader intro={calendar.intro} />
      <Timeline steps={calendar.steps} className="mt-14 lg:mt-20" />
      <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 lg:mt-20">
        <p className="label-condensed w-fit rounded-control bg-accent px-4 py-2 text-xs text-night">{calendar.distances}</p>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">{calendar.note}</p>
      </div>
    </Section>
  );
}

export function Closing2028() {
  const { closing } = temporada2028;
  return (
    <Section tone="lilac">
      <div className="flex flex-col gap-10 xl:flex-row xl:items-end xl:justify-between">
        <SectionHeader intro={closing.intro} />
        <div className="flex flex-col items-start gap-3 sm:flex-row xl:shrink-0">
          <CTAButton href={closing.primary.href}>{closing.primary.label}</CTAButton>
          <CTAButton href={closing.secondary.href} variant="outline">
            {closing.secondary.label}
          </CTAButton>
        </div>
      </div>
    </Section>
  );
}
