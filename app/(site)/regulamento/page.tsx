import type { Metadata } from "next";

import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { event, regulamento, siteUrl } from "@/data/event";
import { getRegulamento, type RegulamentoBlock } from "@/lib/regulamento";

/**
 * Regulamento oficial, no mesmo esquema da Meia de Curitiba: o texto vem do
 * Google Doc da organização (ver `regulamento` em data/event.ts). A página é
 * estática e se refaz no máximo a cada 5 minutos (ISR): quem edita o doc vê a
 * mudança no site sem deploy. Precisa ser literal — o Next lê este valor na
 * compilação. Mantenha igual a `regulamento.revalidateSeconds`.
 *
 * Sem `"use client"` e sem GSAP: é documento, e o leitor precisa de Ctrl+F,
 * não de animação.
 */
export const revalidate = 300;

const description =
  "Regulamento oficial do Circuito Verão 2027 em Caiobá: prova, kits, inscrições, premiação, percurso e categorias.";

export const metadata: Metadata = {
  title: "Regulamento",
  description,
  alternates: { canonical: `${siteUrl}/regulamento` },
  // O `openGraph` da página substitui o da raiz inteiro (o Next não mescla
  // o objeto): sem repetir `images`, o link do regulamento sairia sem foto.
  openGraph: {
    url: `${siteUrl}/regulamento`,
    title: "Regulamento · Circuito Verão",
    description,
    ...(event.ogImage
      ? { images: [{ url: event.ogImage.src, width: event.ogImage.width, height: event.ogImage.height, alt: event.ogImage.alt }] }
      : {}),
  },
  twitter: { title: "Regulamento · Circuito Verão", description },
};

const hora = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

/** Botão de contorno da página (PDF e documento), no raio dos controles do site. */
const outlineLink =
  "label-condensed inline-flex w-fit items-center gap-3 rounded-control border border-line-strong px-6 py-3.5 text-xs text-ink transition-colors hover:border-accent-ink hover:text-accent-ink";

function Blocks({ blocks }: { blocks: RegulamentoBlock[] }) {
  return blocks.map((block, index) => {
    if (block.type === "clause") {
      return (
        <p key={index} className="grid gap-1 leading-relaxed text-ink sm:grid-cols-[4.5rem_1fr] sm:gap-4">
          <span className="label-condensed pt-0.5 text-[0.8rem] text-accent-ink">{block.number}</span>
          <span>{block.text}</span>
        </p>
      );
    }
    if (block.type === "bullets") {
      return (
        <ul key={index} className="flex flex-col gap-2 sm:pl-[5.5rem]">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 leading-relaxed text-ink">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={index} className="leading-relaxed text-ink-muted sm:pl-[5.5rem]">
        {block.text}
      </p>
    );
  });
}

export default async function RegulamentoPage() {
  const doc = await getRegulamento();

  return (
    <Section tone="sand" className="pt-28 sm:pt-32 lg:pt-40">
      {/* O título visível É o <h1> da página. */}
      <SectionHeader intro={regulamento.intro} as="h1">
        <a href={regulamento.pdfUrl} target="_blank" rel="noopener noreferrer" className={outlineLink}>
          {regulamento.pdfLabel}
          <span className="sr-only"> (abre em nova aba)</span>
          <span aria-hidden>↓</span>
        </a>
      </SectionHeader>

      {doc ? (
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[15rem_1fr] lg:gap-16">
          <nav aria-label="Seções do regulamento" className="lg:sticky lg:top-28 lg:self-start">
            <p className="label-condensed mb-4 text-[0.68rem] text-ink-muted">{regulamento.sectionsLabel}</p>
            <ol className="flex flex-col gap-2 border-l border-line pl-4">
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="label-condensed flex gap-2 text-[0.72rem] text-ink/80 transition-colors hover:text-accent-ink"
                  >
                    <span className="text-accent-ink">{section.number}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex min-w-0 flex-col gap-14">
            <header className="flex flex-col gap-3">
              <h2 className="title-sans text-[clamp(1.5rem,3.2vw,2.2rem)] leading-tight">{doc.title}</h2>
              <p className="label-condensed text-[0.66rem] text-ink-muted">
                {regulamento.fetchedPrefix} {hora.format(doc.fetchedAt)} · {regulamento.fetchedSuffix}
              </p>
            </header>

            {doc.intro.length > 0 ? (
              <div className="flex flex-col gap-4">
                <Blocks blocks={doc.intro} />
              </div>
            ) : null}

            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="flex scroll-mt-28 flex-col gap-4">
                <h3 className="title-sans flex items-baseline gap-3 border-b border-line pb-3 text-[clamp(1.3rem,2.4vw,1.8rem)]">
                  <span className="text-accent-ink">{section.number}.</span>
                  {section.title}
                </h3>
                <Blocks blocks={section.blocks} />
              </section>
            ))}

            {doc.closing ? <p className="label-condensed text-xs text-ink-muted">{doc.closing}</p> : null}
          </div>
        </div>
      ) : (
        <div className="mt-12 flex max-w-2xl flex-col gap-5">
          <h2 className="title-sans text-[clamp(1.6rem,3.6vw,2.4rem)]">{regulamento.unavailable.title}</h2>
          <p className="leading-relaxed text-ink-muted">{regulamento.unavailable.text}</p>
          <a href={regulamento.viewUrl} target="_blank" rel="noopener noreferrer" className={outlineLink}>
            {regulamento.unavailable.cta} <span aria-hidden>↗</span>
          </a>
        </div>
      )}
    </Section>
  );
}
