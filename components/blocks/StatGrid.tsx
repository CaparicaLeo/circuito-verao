"use client";

import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";
import { cn } from "@/lib/cn";
import type { StatItem } from "@/data/types";

/**
 * Fileira de números de cartaz com régua no topo — o slide 03 do deck.
 *
 * Os valores vêm como texto ("3.000", "R$ 2,7 a 4,5 mi"): não contam do zero.
 * Faixas e unidades misturadas não cabem num countUp, e o número certo já
 * está no HTML para busca e leitor de tela.
 */
export function StatGrid({
  items,
  className,
  columns = 3,
  size = "lg",
}: {
  items: StatItem[];
  className?: string;
  columns?: 2 | 3 | 4;
  /** `sm` para colunas estreitas (4 por linha, ou ao lado de outro bloco):
      "R$ 2,7 a 4,5 mi" e "Arena fixa" estouravam a coluna no tamanho cheio. */
  size?: "lg" | "sm";
}) {
  const root = useGsapScroll<HTMLDListElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-stat]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <dl
      ref={root}
      className={cn(
        "grid gap-x-10 gap-y-12",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.id} data-stat className="flex flex-col border-t-2 border-line-strong pt-6">
          {/* <dt> antes no código (HTML válido), número antes na tela (order). */}
          <dt className="label-condensed order-2 mt-5 text-xs text-ink">{item.label}</dt>
          <dd
            className={cn(
              "poster-number order-1 text-accent-ink",
              size === "lg" ? "text-[clamp(2.75rem,7vw,5rem)]" : "text-[clamp(2rem,6vw,2.75rem)] lg:text-[clamp(1.75rem,2.6vw,2.75rem)]",
            )}
          >
            {item.value}
          </dd>
          {item.detail ? (
            <dd className="order-3 mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">{item.detail}</dd>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
