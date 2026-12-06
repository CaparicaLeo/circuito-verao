import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionTone = "night" | "sand" | "lilac" | "sun";

/**
 * Cada tom liga a classe `tone-*` (app/globals.css), que redefine os tokens
 * de cor para tudo o que está dentro, e pinta o fundo com o `surface` dela.
 *
 * A página é roxa com intervalos (manual 03.2: 60% roxo, 30% amarelo, 10%
 * neutro). O neutro (`sand`) entra onde há leitura longa; o lilás separa duas
 * seções claras seguidas; o amarelo (`sun`) é chapa pontual. Duas vizinhas no
 * mesmo tom leem como uma seção só — alterne.
 */
const toneClasses: Record<SectionTone, string> = {
  night: "tone-night bg-surface text-ink",
  sand: "tone-sand bg-surface text-ink",
  lilac: "tone-lilac bg-surface text-ink",
  sun: "tone-sun bg-surface text-ink",
};

/**
 * Wrapper de seção: âncora, tom de fundo, ritmo vertical e container.
 * Toda seção passa por aqui, para o espaçamento do site ficar num lugar só.
 */
export function Section({
  id,
  tone = "night",
  children,
  className,
  containerClassName,
  as: Component = "section",
  bleed = false,
}: {
  id?: string;
  tone?: SectionTone;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  as?: "section" | "div" | "footer";
  /** `true` remove o container (faixas de largura total). */
  bleed?: boolean;
}) {
  return (
    <Component
      id={id}
      className={cn(
        "relative scroll-mt-24 py-20 sm:py-28 lg:py-36",
        toneClasses[tone],
        className,
      )}
    >
      {bleed ? (
        children
      ) : (
        <div className={cn("container-page", containerClassName)}>{children}</div>
      )}
    </Component>
  );
}