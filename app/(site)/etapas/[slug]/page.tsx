import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EtapaHero } from "@/components/etapa/EtapaHero";
import { EtapaAbout } from "@/components/etapa/EtapaAbout";
import { EtapaRaces } from "@/components/etapa/EtapaRaces";
import { OtherEtapas } from "@/components/etapa/OtherEtapas";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { WeekendSection } from "@/components/sections/WeekendSection";
import { EtapaJsonLd } from "@/components/seo/EventJsonLd";
import { etapaDateLabel, etapas, event, getEtapa, siteUrl } from "@/data/event";

/** Uma página por etapa, gerada no build; slug fora da lista é 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return etapas.map((etapa) => ({ slug: etapa.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const etapa = getEtapa((await params).slug);
  if (!etapa) return {};

  const title = `Etapa ${etapa.name}`;
  const description = `${event.name} · Etapa ${etapa.number} ${etapa.name} (${etapa.city} - PR): corridas de ${etapa.distances.join(" e ")}, ${etapaDateLabel(etapa).toLowerCase()}. ${etapa.tagline}`;
  const url = `${siteUrl}/etapas/${etapa.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    // O `openGraph` da página substitui o da raiz inteiro (o Next não mescla).
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      siteName: event.shortName,
      title: `${title} · ${event.name}`,
      description,
      images: [{ url: etapa.media.src, width: etapa.media.width, height: etapa.media.height, alt: etapa.media.alt }],
    },
    twitter: { card: "summary_large_image", title: `${title} · ${event.name}`, description, images: [etapa.media.src] },
  };
}

/**
 * Página da etapa: o destino dos anúncios de cada cidade. Repete o que é do
 * circuito (o fim de semana, o fecho) e troca o que é da etapa (foto, cidade,
 * data, provas, CTA com a etapa já marcada na lista de espera).
 *
 * Tons: roxo (hero) · neutro (cidade) · roxo (provas) · neutro (fim de
 * semana) · lilás (outras etapas) · roxo (fecho).
 */
export default async function EtapaPage({ params }: { params: Promise<{ slug: string }> }) {
  const etapa = getEtapa((await params).slug);
  if (!etapa) notFound();

  return (
    <>
      <EtapaJsonLd etapa={etapa} />
      <EtapaHero etapa={etapa} />
      <EtapaAbout etapa={etapa} />
      <EtapaRaces etapa={etapa} />
      <WeekendSection />
      <OtherEtapas current={etapa.slug} />
      <FinalCtaSection />
    </>
  );
}
