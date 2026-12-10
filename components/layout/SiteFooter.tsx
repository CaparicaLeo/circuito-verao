import Image from "next/image";
import Link from "next/link";

import { etapaDateShort, etapas, event, mainNav } from "@/data/event";

/** Âncora de seção vira caminho absoluto: o índice funciona fora da home. */
const navHref = (href: string) => (href.startsWith("/") ? href : `/${href}`);

/**
 * Rodapé no roxo fundo: assinatura e organizador à esquerda, a(s) etapa(s)
 * ao centro, índice à direita.
 */
export function SiteFooter() {
  return (
    <footer className="tone-deep border-t border-line bg-surface text-ink">
      <div className="container-page grid gap-12 py-14 md:grid-cols-3 lg:py-16">
        <div>
          <Image
            src={event.logo.src}
            alt="Circuito Verão"
            width={event.logo.width}
            height={event.logo.height}
            className="h-auto w-full max-w-[13rem]"
          />
          <p className="label-condensed mt-6 text-[0.7rem] text-accent-ink">{event.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
            {event.region} · {event.period}
          </p>
          <p className="label-condensed mt-4 text-[0.65rem] text-ink-muted">
            Realização: {event.organizer.name}
          </p>
        </div>

        <nav aria-label="Etapas">
          <p className="label-condensed text-[0.65rem] text-ink-muted">
            {etapas.length > 1 ? "As etapas" : "A etapa"}
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {etapas.map((etapa) => (
              <li key={etapa.slug}>
                <Link
                  href={`/etapas/${etapa.slug}`}
                  className="group flex items-baseline gap-3 text-sm text-ink/85 transition-colors hover:text-accent-ink"
                >
                  <span className="label-condensed text-[0.65rem] text-accent-ink">{etapa.number}</span>
                  {etapa.name}
                  <span className="text-xs text-ink-muted">· {etapaDateShort(etapa)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Índice" className="md:justify-self-end">
          <ul className="flex flex-col gap-3 md:text-right">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={navHref(item.href)}
                  className="text-sm text-ink/85 transition-colors hover:text-accent-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {event.organizer.name}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/politica-de-privacidade" className="transition-colors hover:text-ink">
              Política de Privacidade
            </Link>
            <a href={event.organizer.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
