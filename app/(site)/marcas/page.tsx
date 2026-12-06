import type { Metadata } from "next";

import {
  MarcasAudience,
  MarcasHero,
  MarcasImpact,
  MarcasLead,
  MarcasOpportunities,
} from "@/components/marcas/MarcasSections";
import { marcas } from "@/data/marcas";
import { event, siteUrl } from "@/data/event";

const title = "Marcas e patrocínio";
const description = marcas.hero.description;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/marcas` },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${siteUrl}/marcas`,
    siteName: event.shortName,
    title: `${title} · ${event.name}`,
    description,
    images: [{ url: marcas.hero.media.src, width: marcas.hero.media.width, height: marcas.hero.media.height, alt: marcas.hero.media.alt }],
  },
};

/**
 * /marcas — o deck comercial em página: público, projeção, formatos e o
 * contato. Tons: roxo · neutro · amarelo · roxo · lilás.
 */
export default function MarcasPage() {
  return (
    <>
      <MarcasHero />
      <MarcasAudience />
      <MarcasImpact />
      <MarcasOpportunities />
      <MarcasLead />
    </>
  );
}
