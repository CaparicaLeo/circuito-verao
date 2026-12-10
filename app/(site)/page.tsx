import { EtapasSection } from "@/components/sections/EtapasSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LegadoSection } from "@/components/sections/LegadoSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { NumbersSection } from "@/components/sections/NumbersSection";
import { VeraoMaiorSection } from "@/components/sections/VeraoMaiorSection";
import { WaitlistSection } from "@/components/sections/WaitlistSection";
import { WeekendSection } from "@/components/sections/WeekendSection";
import { EventJsonLd, FaqJsonLd } from "@/components/seo/EventJsonLd";

/**
 * Home do Circuito Verão 2027.
 *
 * A ordem vende o circuito antes da prova: a promessa ("o verão em
 * movimento"), o conceito, a etapa de Caiobá (a informação que decide), os
 * números, o fim de semana inteiro, o Verão Maior como argumento de viagem, o
 * legado, e só então o pedido de contato — quando a pessoa já sabe o que vai
 * encontrar. FAQ e fecho no fim.
 *
 * Tons em alternância (manual 03.2, roxo dominante): roxo · neutro · roxo ·
 * amarelo · neutro · roxo · lilás · roxo · neutro · roxo. Duas vizinhas no
 * mesmo tom leem como uma seção só — ao reordenar, confira.
 *
 * Cada seção lê o próprio conteúdo de data/event.ts — reordenar é mover uma linha.
 */
export default function HomePage() {
  return (
    <>
      <EventJsonLd />
      <FaqJsonLd />

      <HeroSection />
      <ManifestoSection />
      <EtapasSection />
      <NumbersSection />
      <WeekendSection />
      <VeraoMaiorSection />
      <LegadoSection />
      <WaitlistSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
