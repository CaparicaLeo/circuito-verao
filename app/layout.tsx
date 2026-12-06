import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";

import { CookieBanner } from "@/components/analytics/CookieBanner";
import { TrackingScripts } from "@/components/analytics/TrackingScripts";
import { UtmForwarder } from "@/components/analytics/UtmForwarder";
import { AnimationProvider } from "@/components/animation/AnimationProvider";
import { event, seoDescription, seoTitle, siteUrl } from "@/data/event";

import { fontVariables } from "./fonts";
import { theme, themeCss } from "./theme";
import "./globals.css";

/** O título leva "Litoral do Paraná": "Circuito Verão" sozinho colide com
    circuitos homônimos de outros estados. O <h1> da home é o nome oficial. */
const title = seoTitle;
const og = event.ogImage
  ? { url: event.ogImage.src, width: event.ogImage.width, height: event.ogImage.height, alt: event.ogImage.alt }
  : null;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s · ${event.name}`,
  },
  description: seoDescription,
  /** Canonical da home. Cada rota declara o seu no próprio page.tsx: no App
      Router o metadata do layout é herdado, e sem isso as etapas se
      declarariam duplicatas da home. */
  alternates: { canonical: siteUrl },
  applicationName: event.shortName,
  keywords: [
    "Circuito Verão",
    "corrida de rua",
    "litoral do Paraná",
    "Guaratuba",
    "Caiobá",
    "Matinhos",
    "Praia de Leste",
    "Pontal do Paraná",
    "5 km",
    "10 km",
    "Verão Maior Paraná",
    "Thomé & Santos",
    "corrida 2027",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: event.shortName,
    title,
    description: seoDescription,
    ...(og ? { images: [og] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: seoDescription,
    ...(og ? { images: [og.url] } : {}),
  },
};

export const viewport: Viewport = {
  /* Vem do tema, como todo hex de marca do projeto. */
  themeColor: theme.colors.night,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={fontVariables}>
      <head>
        {/*
          O tema é injetado como custom properties `--cv-*` e os tokens do
          Tailwind apontam para elas (ver app/globals.css). É isso que mantém
          todo hex de marca dentro de app/theme.ts.

          No <head> e antes da folha do Tailwind: as duas camadas usam nomes
          diferentes, então não há disputa de cascata — a ordem aqui é só para
          a primeira pintura já ter as cores.
        */}
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
      </head>
      <body className="min-h-dvh antialiased">
        {/* Provider global de animação: centraliza a manutenção do ScrollTrigger. */}
        <AnimationProvider>{children}</AnimationProvider>
        {/* Vercel Web Analytics: só envia eventos em produção na Vercel; em dev fica em modo debug no console. */}
        <Analytics />
        {/* Terceiros só depois do aceite (lib/consent.ts). */}
        <TrackingScripts />
        <UtmForwarder />
        <CookieBanner />
      </body>
    </html>
  );
}
