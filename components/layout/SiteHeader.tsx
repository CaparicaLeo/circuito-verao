"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CTAButton } from "@/components/ui/CTAButton";
import { event, mainNav, registrationCta } from "@/data/event";
import { cn } from "@/lib/cn";

/**
 * Âncora de seção (#trajeto, #percursos...) vira caminho absoluto
 * (/#trajeto): na home o navegador rola na mesma página, e fora dela o link
 * leva de volta à seção da landing. O "Regulamento" já entra com caminho
 * próprio (/regulamento) e passa intacto.
 */
const navHref = (href: string) => (href.startsWith("/") ? href : `/${href}`);

/**
 * Header do site: roxo fundo, com a assinatura amarela (versão negativa do
 * manual). Transparente sobre o hero no topo; ao rolar, vira chapa de vidro.
 */
export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  /* Páginas que abrem numa seção clara não têm foto escura atrás do topo: lá
     o header já nasce com chapa, senão o menu claro some sobre o neutro. */
  const pathname = usePathname();
  const opensOnLight = pathname === "/regulamento" || pathname === "/politica-de-privacidade";
  const solid = isScrolled || isMenuOpen || opensOnLight;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "tone-deep fixed inset-x-0 top-0 z-50 text-ink transition-colors duration-300",
        solid
          ? "border-b border-line bg-surface/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 leading-none"
          aria-label={event.name}
        >
          {/*
            O lockup horizontal (símbolo + palavra-marca) mora em
            `event.logo`, numa peça só: cabe na altura da barra sem estourar
            o topo. O `alt` vem vazio do dado de propósito: este link já
            declara `aria-label={event.name}`, e a imagem dentro dele é
            decorativa — o nome não precisa ser anunciado duas vezes.
          */}
          {event.logo ? (
            <Image
              src={event.logo.src}
              alt={event.logo.alt}
              width={event.logo.width}
              height={event.logo.height}
              loading="eager"
              className="h-10 w-auto lg:h-12"
            />
          ) : (
            <span className="headline text-xl text-ink sm:text-2xl">
              {event.shortName}
            </span>
          )}
        </Link>

        {/* Menu horizontal a partir do xl (oito itens não cabem em 1024px); abaixo, o botão "Menu". */}
        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={navHref(item.href)}
                  className="label-condensed text-[0.7rem] whitespace-nowrap text-ink-muted transition-colors hover:text-accent-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Atalho para /2028 abaixo do xl: lá o menu horizontal some no botão
              "Menu", e a próxima temporada não pode ficar escondida. */}
          <Link
            href="/2028"
            aria-current={pathname === "/2028" ? "page" : undefined}
            className="label-condensed inline-flex min-h-11 items-center rounded-control border border-accent px-4 text-[0.7rem] text-accent-ink transition-colors hover:bg-accent hover:text-night xl:hidden"
          >
            2028
          </Link>
          <CTAButton
            href={registrationCta.href}
            size="md"
            animateIn={false}
            className="hidden sm:inline-flex"
          >
            {registrationCta.label}
          </CTAButton>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            className="label-condensed min-h-11 cursor-pointer rounded-control border border-line-strong px-5 py-2.5 text-[0.7rem] xl:hidden"
          >
            {isMenuOpen ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!isMenuOpen}
        className="border-t border-line bg-surface xl:hidden"
      >
        <nav aria-label="Navegação principal (mobile)" className="container-page py-6">
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={navHref(item.href)}
                  onClick={() => setIsMenuOpen(false)}
                  className="title-sans block py-3 text-xl text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <CTAButton
            href={registrationCta.href}
            className="mt-5 w-full sm:hidden"
            animateIn={false}
          >
            {registrationCta.label}
          </CTAButton>
        </nav>
      </div>
    </header>
  );
}
