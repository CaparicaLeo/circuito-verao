"use client";

import { ContactForm } from "@/components/blocks/ContactForm";
import { CTAButton } from "@/components/ui/CTAButton";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contact, registrationCta } from "@/data/event";
import { fadeUp } from "@/lib/animations/presets";
import { useGsapScroll } from "@/lib/hooks/useGsapScroll";

/**
 * Contato: o convite e os atalhos à esquerda, o formulário à direita (empilha
 * no celular). Quem chegou aqui querendo correr acha o botão de inscrição
 * antes de escrever uma mensagem perguntando onde se inscreve.
 */
export function ContactSection({
  as = "h2",
  className,
}: {
  as?: "h1" | "h2";
  className?: string;
}) {
  const root = useGsapScroll<HTMLDivElement>(({ scope, prefersReducedMotion }) => {
    fadeUp(scope.querySelectorAll("[data-reveal]"), { prefersReducedMotion, trigger: scope });
  });

  return (
    <Section id="contato" tone="night" className={className}>
      <div ref={root} className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <SectionHeader intro={contact.intro} as={as}>
          <div data-reveal className="mt-2 flex flex-col gap-5 border-t border-line pt-6">
            <p className="text-base">
              {contact.emailLead}{" "}
              <a href={`mailto:${contact.email}`} className="text-accent-ink underline underline-offset-2">
                {contact.email}
              </a>
            </p>
            <div>
              <CTAButton href={registrationCta.href} variant="outline" animateIn={false}>
                {registrationCta.label}
              </CTAButton>
              <p className="mt-3 max-w-sm text-sm text-ink-muted">{registrationCta.note}</p>
            </div>
          </div>
        </SectionHeader>

        {/* O formulário não leva `data-reveal`: começar invisível e depender
            do ScrollTrigger para aparecer é arriscar um campo sem foco
            possível para quem chega pela âncora. */}
        <ContactForm />
      </div>
    </Section>
  );
}
