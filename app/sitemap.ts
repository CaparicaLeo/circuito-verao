import type { MetadataRoute } from "next";

import { etapas, siteUrl } from "@/data/event";
import { getRegulamento } from "@/lib/regulamento";

/** Refeito de hora em hora: o regulamento pode ser publicado sem deploy. */
export const revalidate = 3600;

/** Rotas: a home, a(s) etapa(s), 2028, marcas, o contato, a política de privacidade e, quando houver documento, o regulamento. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const regulamento = await getRegulamento();

  return [
    /*
      Sem `lastModified`: `new Date()` marcava "mudou agora" a cada build, e o
      Google passa a ignorar um lastmod que sempre diz isso. O /regulamento
      só entra quando há documento (enquanto vazio, a página é noindex).
    */
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    ...etapas.map((etapa) => ({
      url: `${siteUrl}/etapas/${etapa.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: `${siteUrl}/2028`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/marcas`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/contato`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/politica-de-privacidade`, changeFrequency: "yearly", priority: 0.2 },
    ...(regulamento
      ? [{ url: `${siteUrl}/regulamento`, changeFrequency: "weekly" as const, priority: 0.7 }]
      : []),
  ];
}
