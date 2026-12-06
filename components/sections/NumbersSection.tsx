"use client";

import Image from "next/image";

import { StatGrid } from "@/components/blocks/StatGrid";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { event, numbers } from "@/data/event";

/**
 * A chapa amarela da home: roxo sobre amarelo, a versão positiva da marca
 * (manual 02.6). O sol gira devagar no canto — o grafismo como animação
 * (manual 05.1), atrás do conteúdo e sem disputar com ele.
 */
export function NumbersSection() {
  return (
    <Section id="numeros" tone="sun" className="overflow-hidden">
      <Image
        src={event.sun.src.replace("amarelo", "roxo")}
        alt=""
        aria-hidden
        width={event.sun.width}
        height={event.sun.height}
        className="sun-spin pointer-events-none absolute -top-24 -right-24 size-72 opacity-10 sm:size-96 lg:-top-32 lg:-right-32 lg:size-[32rem]"
      />
      <div className="relative">
        <Eyebrow>{numbers.eyebrow}</Eyebrow>
        <StatGrid items={numbers.items} className="mt-10" />
        <p className="mt-10 text-xs text-ink-muted">{numbers.note}</p>
      </div>
    </Section>
  );
}
