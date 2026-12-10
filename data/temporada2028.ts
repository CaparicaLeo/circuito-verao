import type { Cta, Media, SectionIntro, StatItem, TimelineStep } from "./types";

/**
 * Página /2028: o que a apresentação "CIRCUITO VERÃO CAIOBA+thome"
 * (dez/2026) diz sobre a temporada seguinte — slides 16 ("Em 2028, quatro
 * eventos independentes"), 17 ("Quatro fins de semana dentro do Verão Maior")
 * e 18 ("Mas e 2028?").
 *
 * Honestidade de dado: são metas de planejamento, e a própria apresentação
 * diz "ordem das cidades a definir". Por isso as datas NÃO são atribuídas a
 * cidade nenhuma — a linha do tempo mostra "1ª a 4ª etapa" com a data, e as
 * sedes vêm à parte, sem ordem.
 */
export const temporada2028 = {
  page: {
    title: "Circuito Verão 2028",
    description:
      "Em 2028, o Circuito Verão vira temporada: quatro etapas no litoral do Paraná (Guaratuba, Caiobá, Praia de Leste e Ilha do Mel), em quatro fins de semana de janeiro, dentro do Verão Maior Paraná.",
  },

  hero: {
    eyebrow: "Circuito Verão · Próxima temporada",
    title: "Mas e 2028?",
    lead: "Quatro eventos independentes na mesma temporada.",
    media: {
      src: "/images/pelotao-orla.webp",
      alt: "Pelotão de corredores com a camiseta do Circuito Verão na avenida da orla",
      width: 1600,
      height: 1600,
    } satisfies Media,
    /** Quem chega empolgado com 2028 tem uma prova para correr agora. */
    primary: {
      label: "Correr em Caiobá em 2027",
      href: "https://www.ticketsports.com.br/e/CIRCUITO-VER%C3%83O-CAIOB%C3%81-89257",
    } satisfies Cta,
    secondary: { label: "Ver a etapa 2027", href: "/etapas/caioba" } satisfies Cta,
  },

  /** Slide 16: "O circuito em números". */
  numbers: {
    eyebrow: "O circuito em números · 2028",
    items: [
      {
        id: "etapas",
        value: "4",
        label: "Etapas",
        detail: "Guaratuba, Caiobá, Praia de Leste e Ilha do Mel, em fins de semana diferentes.",
      },
      {
        id: "atletas",
        value: "4.000",
        label: "Atletas previstos · meta",
        detail: "Mil atletas inscritos por etapa, em provas de 5 e 10 km.",
      },
      {
        id: "municipios",
        value: "4",
        label: "Municípios impactados",
        detail: "Pontal do Paraná, Guaratuba, Matinhos e Paranaguá.",
      },
    ] satisfies StatItem[],
    note: "Metas de planejamento para o circuito completo.",
  },

  /** Slide 17: "Em conjunto com o Verão Maior Paraná". */
  calendar: {
    intro: {
      eyebrow: "Em conjunto com o Verão Maior Paraná",
      title: "Quatro fins de semana de corrida",
      description: "Quatro domingos de janeiro de 2028, um em cada sede, dentro do Verão Maior Paraná.",
    } satisfies SectionIntro,
    steps: [
      { id: "e1", phase: "1ª etapa", title: "09 de janeiro", detail: "Domingo · sede a definir" },
      { id: "e2", phase: "2ª etapa", title: "16 de janeiro", detail: "Domingo · sede a definir" },
      { id: "e3", phase: "3ª etapa", title: "23 de janeiro", detail: "Domingo · sede a definir" },
      { id: "e4", phase: "4ª etapa", title: "30 de janeiro", detail: "Domingo · sede a definir" },
    ] satisfies TimelineStep[],
    distances: "5 km e 10 km",
    note: "As etapas acontecem junto com a programação do Verão Maior, que tem shows em Matinhos e Pontal do Paraná de 8 a 31 de janeiro de 2028. A ordem das cidades ainda vai ser definida.",
  },

  /**
   * Slides 16 e 17: as quatro sedes. Sem data em card nenhum — a ordem das
   * cidades ainda não foi definida. As fotos de Praia de Leste e da Ilha do
   * Mel são do Wikimedia Commons (CC BY-SA): a licença pede o crédito do
   * autor, que vai em `credit` e aparece no card. Trocar por foto própria é
   * trocar `media` e apagar `credit`.
   */
  cities: {
    intro: {
      eyebrow: "As sedes",
      title: "Quatro destinos no litoral",
      description: "Cada etapa é um evento independente, com provas de 5 e 10 km, num fim de semana diferente.",
    } satisfies SectionIntro,
    items: [
      {
        id: "guaratuba",
        name: "Guaratuba",
        city: "Guaratuba",
        tagline: "Litoral sul do Paraná, entre a baía e o mar.",
        media: {
          src: "/images/etapa-guaratuba.webp",
          alt: "Vista aérea da ponte estaiada de Guaratuba sobre a baía, com o morro ao fundo",
          width: 1500,
          height: 1000,
        },
      },
      {
        id: "caioba",
        name: "Caiobá",
        city: "Matinhos",
        tagline: "Energia, movimento e experiências à beira-mar. A sede da edição 2027.",
        media: {
          src: "/images/etapa-caioba.webp",
          alt: "Orla de Caiobá vista do alto, com o mar à esquerda e os prédios junto à praia",
          width: 1050,
          height: 589,
        },
      },
      {
        id: "praia-de-leste",
        name: "Praia de Leste",
        city: "Pontal do Paraná",
        tagline: "A longa faixa de areia de Pontal do Paraná.",
        media: {
          src: "/images/praia-de-leste.webp",
          alt: "Guarita de salva-vidas na areia de Praia de Leste, com o mar ao fundo",
          width: 1200,
          height: 764,
        },
        credit: {
          text: "Foto: HenriqueRosaFotografia · CC BY-SA 3.0",
          href: "https://commons.wikimedia.org/wiki/File:Praia_de_Leste_no_Paran%C3%A1.jpg",
        },
      },
      {
        id: "ilha-do-mel",
        name: "Ilha do Mel",
        city: "Paranaguá",
        tagline: "A ilha sem carros na baía de Paranaguá.",
        media: {
          src: "/images/ilha-do-mel.webp",
          alt: "Vista do alto da Ilha do Mel, com o morro, a mata e as praias dos dois lados",
          width: 1200,
          height: 800,
        },
        credit: {
          text: "Foto: Kelly da Silva KS · CC BY-SA 4.0",
          href: "https://commons.wikimedia.org/wiki/File:Vista_de_Cima_da_Ilha_do_Mel_-_Paranagu%C3%A1_-_Paran%C3%A1.jpg",
        },
      },
    ] satisfies {
      id: string;
      name: string;
      city: string;
      tagline: string;
      media: Media | null;
      credit?: { text: string; href: string };
    }[],
    cardEyebrow: "Sede",
  },

  /** Fecho: marcas e contato. */
  closing: {
    intro: {
      eyebrow: "Faça parte",
      title: "Quer estar no circuito de 2028?",
      description:
        "Marcas, prefeituras e parceiros que querem uma temporada inteira no litoral do Paraná podem falar com a Thome & Santos desde já.",
    } satisfies SectionIntro,
    primary: { label: "Conhecer as cotas", href: "/marcas" } satisfies Cta,
    secondary: { label: "Fale com a gente", href: "/contato" } satisfies Cta,
  },
};
