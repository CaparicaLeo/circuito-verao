"use client";

import { BrandLeadForm } from "@/components/marcas/BrandLeadForm";
import { IconGridBlock } from "@/components/blocks/IconGridBlock";
import { StatGrid } from "@/components/blocks/StatGrid";
import { CTAButton } from "@/components/ui/CTAButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { Media } from "@/components/ui/Media";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { marcas } from "@/data/marcas";
import { fadeUp, parallax } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

function useReveal<T extends HTMLElement>() {
  return useGsapScroll<T>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal]"), { prefersReducedMotion, trigger: scope });
  });
}

/** Abertura: a ponte de Guaratuba ao pôr do sol, o laranja do slide 08. */
export function MarcasHero() {
  const root = useGsapScroll<HTMLElement>(({ scope, prefersReducedMotion, gsap }) => {
    parallax(scope.querySelector("[data-hero-media]"), { prefersReducedMotion, trigger: scope, strength: 10 });
    if (prefersReducedMotion) return;
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from("[data-headline-line]", { yPercent: 115, duration: 1, stagger: 0.08 })
      .from("[data-hero-fade]", { opacity: 0, y: 20, duration: 0.8, stagger: 0.08 }, "-=0.6");
  });
  const { hero } = marcas;

  return (
    <section
      ref={root}
      className="tone-night relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-surface pt-28 text-ink"
    >
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <div data-hero-media className="absolute inset-x-0 -top-[6%] h-[112%]">
          <Media media={hero.media} preload sizes="100vw" className="h-full w-full bg-transparent" stretch />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-surface from-15% via-surface/70 via-50% to-surface/20" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-surface/80 to-transparent lg:block" />
      </div>

      <div className="container-page pb-14 lg:pb-20">
        <Eyebrow data-hero-fade className="w-fit">{hero.eyebrow}</Eyebrow>
        <Headline lines={hero.lines} className="mt-6 text-[clamp(2.25rem,6.5vw,5.25rem)]" />
        <h1 data-hero-fade className="label-condensed mt-6 text-sm text-accent-ink">{hero.headline}</h1>
        <p data-hero-fade className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {hero.description}
        </p>
        <div data-hero-fade className="mt-8">
          <CTAButton href="#contato" pulse animateIn={false}>
            {hero.cta}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

/** Quem estará na orla (slide 07). */
export function MarcasAudience() {
  const root = useReveal<HTMLDivElement>();
  const { audience } = marcas;
  return (
    <Section tone="sand">
      <div ref={root}>
        <SectionHeader intro={audience.intro} />
        <div data-reveal className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="border-t-2 border-line-strong pt-6">
            <p className="poster-number text-[clamp(4rem,12vw,8.5rem)] text-accent-ink">{audience.lead.value}</p>
            <p className="label-condensed mt-5 text-xs text-ink">{audience.lead.label}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">{audience.lead.detail}</p>
          </div>
          <StatGrid items={audience.cities} size="sm" />
        </div>
        <p data-reveal className="mt-12 max-w-3xl text-xs leading-relaxed text-ink-muted">{audience.source}</p>
      </div>
    </Section>
  );
}

/** Projeção econômica e alcance (slides 08 e 09), na chapa amarela. */
export function MarcasImpact() {
  const root = useReveal<HTMLDivElement>();
  const { impact, economy } = marcas;
  return (
    <Section tone="sun">
      <div ref={root}>
        <SectionHeader intro={impact.intro} />
        <StatGrid items={impact.items} columns={4} size="sm" className="mt-14 lg:mt-20" />
        <p data-reveal className="mt-12 max-w-3xl text-xs leading-relaxed text-ink-muted">{impact.premises}</p>

        <div data-reveal className="mt-14 border-t border-line-strong pt-8">
          <p className="label-condensed text-[0.7rem] text-ink">{economy.eyebrow}</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {economy.items.map((item) => (
              <li key={item} className="label-condensed rounded-control border border-line-strong px-4 py-2.5 text-[0.7rem]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/** Formatos de patrocínio (slide 11). */
export function MarcasOpportunities() {
  const root = useReveal<HTMLDivElement>();
  return (
    <Section tone="night">
      <div ref={root}>
        <SectionHeader intro={marcas.opportunities.intro} />
      </div>
      <IconGridBlock items={marcas.opportunities.items} className="mt-14 lg:mt-20" />
    </Section>
  );
}

/** Contato comercial. */
export function MarcasLead() {
  const root = useReveal<HTMLDivElement>();
  return (
    <Section id="contato" tone="lilac">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div ref={root}>
          <SectionHeader intro={marcas.lead.intro} />
        </div>
        <BrandLeadForm />
      </div>
    </Section>
  );
}
