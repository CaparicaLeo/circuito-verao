import type { Metadata } from "next";

import {
  Calendar2028,
  Cities2028,
  Closing2028,
  Hero2028,
  Numbers2028,
} from "@/components/sections/Temporada2028";
import { siteUrl } from "@/data/event";
import { temporada2028 } from "@/data/temporada2028";

/**
 * Página da temporada 2028: as metas e o calendário da apresentação de
 * dez/2026 (slides 16 a 18). Tudo vem de data/temporada2028.ts.
 */
const { page, hero } = temporada2028;

export const metadata: Metadata = {
  title: "2028",
  description: page.description,
  alternates: { canonical: `${siteUrl}/2028` },
  // O `openGraph` da página substitui o da raiz inteiro (o Next não mescla).
  openGraph: {
    url: `${siteUrl}/2028`,
    title: page.title,
    description: page.description,
    images: [{ url: hero.media.src, width: hero.media.width, height: hero.media.height, alt: hero.media.alt }],
  },
  twitter: { title: page.title, description: page.description, images: [hero.media.src] },
};

export default function Temporada2028Page() {
  return (
    <>
      <Hero2028 />
      <Numbers2028 />
      <Cities2028 />
      <Calendar2028 />
      <Closing2028 />
    </>
  );
}
