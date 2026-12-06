"use client";

import { drawLine } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";
import { cn } from "@/lib/cn";
import type { TimelineStep } from "@/data/types";

/**
 * Linha do tempo do fim de semana (deck, slide 06): antes → véspera → prova
 * → depois. Horizontal no desktop, vertical no celular; a linha desenha no
 * scroll e acende cada marco ao passar (o mesmo `drawLine` dos pilares).
 */
export function Timeline({ steps, className }: { steps: TimelineStep[]; className?: string }) {
  const root = useGsapScroll<HTMLDivElement>(
    ({ scope, prefersReducedMotion }) => {
      const horizontal = window.matchMedia("(min-width: 1024px)").matches;
      drawLine(scope.querySelector("[data-timeline-line]"), {
        prefersReducedMotion,
        trigger: scope,
        end: horizontal ? "center 55%" : "bottom 70%",
        axis: horizontal ? "x" : "y",
        rail: scope.querySelector<HTMLElement>("[data-timeline-rail]"),
        points: scope.querySelectorAll("[data-step]"),
      });
    },
    [steps.length],
  );

  return (
    <div ref={root} className={cn("relative", className)}>
      <div data-timeline-rail aria-hidden className="absolute size-0 bg-line-strong" />
      <div data-timeline-line aria-hidden className="absolute size-0 bg-accent-ink" />

      <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
        {steps.map((step) => (
          <li key={step.id} data-step data-point className="relative flex gap-5 lg:flex-col lg:gap-6">
            <span
              aria-hidden
              data-point-dot
              className="relative mt-1 size-4 shrink-0 rounded-full border-2 border-accent-ink bg-accent-ink lg:mt-0"
            />
            <span className="flex flex-col gap-2">
              <span className="label-condensed text-[0.7rem] text-accent-ink">{step.phase}</span>
              <span className="title-sans text-xl text-ink sm:text-2xl">{step.title}</span>
              <span className="max-w-xs text-base leading-relaxed text-ink-muted">{step.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
