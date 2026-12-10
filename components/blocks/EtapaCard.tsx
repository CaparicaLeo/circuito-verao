import Link from "next/link";

import { Media } from "@/components/ui/Media";
import { etapaDateLabel } from "@/data/event";
import type { Etapa } from "@/data/types";
import { cn } from "@/lib/cn";

/**
 * Card de etapa: foto da cidade, número e nome em cartaz, tagline e data.
 * O card inteiro é o link para a página da etapa — um alvo grande, e não um
 * botão pequeno no pé.
 *
 * A faixa amarela sob a foto é a dos cards do deck (slide 04); o número em
 * amarelo é a "Etapa 01" do manual (05.3).
 *
 * `wide`: foto e texto lado a lado no desktop, para quando a etapa está
 * sozinha na grade — em um terço da largura, um card só parece sobra.
 */
export function EtapaCard({
  etapa,
  cta,
  wide = false,
  className,
}: {
  etapa: Etapa;
  cta: string;
  wide?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/etapas/${etapa.slug}`}
      data-card
      className={cn(
        "group flex flex-col overflow-hidden rounded-card border border-line bg-surface-alt transition-colors hover:border-accent",
        wide && "lg:flex-row",
        className,
      )}
    >
      <div className={cn("relative aspect-[3/2] overflow-hidden", wide && "lg:aspect-auto lg:min-h-[26rem] lg:w-3/5")}>
        <Media
          media={etapa.media}
          sizes={wide ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"}
          className="h-full w-full"
          imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          stretch
        />
        <span
          aria-hidden
          className={cn("absolute inset-x-0 bottom-0 h-1.5 bg-accent", wide && "lg:inset-x-auto lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1.5")}
        />
      </div>

      <div className={cn("flex flex-1 flex-col gap-4 p-7 lg:p-8", wide && "lg:p-12")}>
        <p className="label-condensed text-[0.7rem] text-accent-ink">
          Etapa {etapa.number} · {etapa.city}
        </p>
        <h3 className="headline text-3xl sm:text-4xl">{etapa.name}</h3>
        <p className="text-base leading-relaxed text-ink-muted">{etapa.tagline}</p>

        <div className="mt-auto flex flex-col gap-4 border-t border-line pt-5">
          <p className="label-condensed text-[0.7rem] text-ink">
            {etapaDateLabel(etapa)} · {etapa.distances.join(" e ")}
          </p>
          <span className="label-condensed inline-flex items-center gap-2 text-xs text-accent-ink">
            {cta}
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
