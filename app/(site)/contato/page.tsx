import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/ContactSection";
import { contact, event, siteUrl } from "@/data/event";

/**
 * Página de contato: a seção com `h1` e o respiro do header fixo. O envio vai
 * para o CRM como oportunidade (ver ContactForm).
 */
const title = "Contato";

export const metadata: Metadata = {
  title,
  description: contact.page.description,
  alternates: { canonical: `${siteUrl}/contato` },
  // O `openGraph` da página substitui o da raiz inteiro (o Next não mescla),
  // por isso a imagem é repetida aqui — mesmo motivo do /regulamento.
  openGraph: {
    url: `${siteUrl}/contato`,
    title: `${title} · Circuito Verão`,
    description: contact.page.description,
    ...(event.ogImage
      ? { images: [{ url: event.ogImage.src, width: event.ogImage.width, height: event.ogImage.height, alt: event.ogImage.alt }] }
      : {}),
  },
  twitter: { title: `${title} · Circuito Verão`, description: contact.page.description },
};

export default function ContatoPage() {
  return <ContactSection as="h1" className="pt-28 sm:pt-32 lg:pt-40" />;
}
