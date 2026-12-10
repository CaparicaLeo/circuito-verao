"use client";

import Image from "next/image";
import Link from "next/link";

import { CTAButton } from "@/components/ui/CTAButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { Marquee } from "@/components/ui/Marquee";
import { Media } from "@/components/ui/Media";
import { etapaDateShort, etapas, event, hero, registrationCta } from "@/data/event";
import { parallax } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/**
 * Hero na composição da capa do deck e do save the date: a corredora em
 * silhueta contra o sol, a assinatura em amarelo grande sobre o céu e a
 * etapa como selo logo abaixo da promessa.
 *
 * A foto ocupa a seção inteira; o roxo sobe da base e da esquerda para o texto
 * ler sobre ela (no celular, só da base — a coluna de texto senta embaixo e o
 * sol fica livre em cima).
 */
export function HeroSection() {
  const root = useGsapScroll<HTMLElement>(({ scope, prefersReducedMotion, gsap }) => {
    parallax(scope.querySelector("[data-hero-media]"), {
      prefersReducedMotion,
      trigger: scope,
      strength: 12,
    });

    if (prefersReducedMotion) return;

    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from("[data-hero-eyebrow]", { opacity: 0, y: 12, duration: 0.6 })
      .from("[data-hero-logo]", { opacity: 0, y: 24, scale: 0.97, duration: 1 }, "-=0.3")
      .from("[data-headline-line]", { yPercent: 115, duration: 1, stagger: 0.08 }, "-=0.6")
      .from("[data-hero-fade]", { opacity: 0, y: 20, duration: 0.8, stagger: 0.08 }, "-=0.6");
  });

  return (
    <section
      ref={root}
      id="hero"
      className="tone-night relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-surface pt-28 text-ink"
    >
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        <div data-hero-media className="absolute inset-x-0 -top-[6%] h-[112%]">
          <Media
            media={event.hero}
            preload
            sizes="100vw"
            className="h-full w-full bg-transparent"
            /* O sol e a atleta estão à direita do quadro: no celular o corte
               segue para lá, senão sobra só céu. */
            imageClassName="object-[68%_50%] lg:object-[60%_50%]"
            stretch
          />
        </div>
        {/* Roxo subindo da base (todas as larguras) e da esquerda (desktop). */}
        <div className="absolute inset-0 bg-linear-to-t from-surface from-10% via-surface/70 via-45% to-surface/10" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-surface/85 via-surface/30 via-50% to-transparent lg:block" />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-surface/70 to-transparent" />
      </div>

      <div className="container-page pb-12 lg:pb-16">
        <Eyebrow data-hero-eyebrow className="w-fit">
          {hero.eyebrow}
        </Eyebrow>

        {/*
          A assinatura é a imagem; o <h1> logo abaixo diz o nome em texto.
          Largura mínima de 240px no celular (manual 02.5: "preferencial
          240px"; abaixo de 140px só o sol).
        */}
        <Image
          data-hero-logo
          src={event.logo.src}
          alt="Circuito Verão"
          width={event.logo.width}
          height={event.logo.height}
          priority
          className="mt-6 h-auto w-[min(82vw,36rem)]"
        />

        <Headline
          lines={hero.headlineLines}
          className="mt-8 text-[clamp(1.75rem,5.4vw,3.75rem)]"
        />

        <h1 data-hero-fade className="label-condensed mt-6 text-sm text-accent-ink">
          {hero.headline}
        </h1>

        {/* O bordão em destaque e o parágrafo logo abaixo, no mesmo bloco. */}
        <div data-hero-fade className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
          <p className="font-semibold text-ink">{hero.subheadline[0]}</p>
          <p className="mt-2">{hero.subheadline[1]}</p>
        </div>

        {/* A etapa como selo — o rodapé da capa da apresentação. Leva à página
            da etapa; com mais etapas, cada uma vira um selo. */}
        <ul data-hero-fade className="mt-7 flex flex-wrap gap-2.5">
          {etapas.map((etapa) => (
            <li key={etapa.slug}>
              <Link
                href={`/etapas/${etapa.slug}`}
                className="group label-condensed flex min-h-11 items-center gap-2.5 rounded-control border border-accent/60 px-4 py-2.5 text-[0.7rem] text-ink transition-colors hover:border-accent hover:bg-accent hover:text-night"
              >
                <span className="text-accent-ink group-hover:text-night">{etapa.number}</span>
                {etapa.name}
                <span aria-hidden className="text-ink-muted group-hover:text-night/70">
                  · {etapaDateShort(etapa)}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div data-hero-fade className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <CTAButton href={registrationCta.href} pulse animateIn={false}>
            {registrationCta.label}
          </CTAButton>
          <CTAButton href="#etapas" variant="outline" animateIn={false}>
            {etapas.length > 1 ? "Ver as etapas" : "Ver a etapa"}
          </CTAButton>
        </div>
      </div>

      <Marquee items={hero.marquee} className="bg-accent text-night" />
    </section>
  );
}
