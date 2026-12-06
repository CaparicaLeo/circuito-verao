import type {
  CardItem,
  Cta,
  Etapa,
  FaqItem,
  HeadlineLine,
  IconItem,
  Media,
  NavItem,
  SectionIntro,
  StatItem,
  TimelineStep,
} from "./types";
import { formatEventDate, formatEventDateShort } from "@/lib/format";

/* ===========================================================================
 * CIRCUITO VERÃO 2027 — TODO o conteúdo do site mora aqui.
 *
 * Fontes, na ordem em que valem:
 *   1. Manual de Marca 2027 (Davis von Randow) — nome, etapas, voz, pilares;
 *   2. Deck comercial "CIRCUITO VERÃO" (12 slides) — conceito, números,
 *      timeline do fim de semana, Verão Maior, legado, oportunidades;
 *   3. Criativo "Save the date" — 24/01.
 *
 * PENDÊNCIAS (o que a Thomé & Santos ainda não confirmou — fica null e o
 * componente cai no estado vazio; NADA de palpite):
 *   1. Webfont da Gendy (ver app/fonts.ts).
 *   2. Data de cada etapa. O deck traz 10, 17 e 24/01/2027 com "ordem das
 *      cidades a definir"; o save the date diz 24/01 sem cidade. Nenhuma data
 *      é atribuída a uma cidade até a organização dizer qual é qual.
 *   3. Link de inscrição (ticketeria) de cada etapa. Até lá, todo CTA leva à
 *      lista de espera.
 *   4. Local de largada/arena e horário de cada etapa.
 *   5. Preço e lotes.
 *   6. Regulamento (Google Docs) — mesmo mecanismo da Corrida Verde.
 *   7. Domínio de produção (ver `fallbackSiteUrl`).
 *   8. Foto de Praia de Leste: a do kit tem marca d'água de terceiro
 *      ("viagensecaminhos.com"). Precisa de licença ou de outra foto antes de
 *      publicar.
 *   9. Imagem de compartilhamento: a atual foi montada aqui (foto do hero +
 *      assinatura); trocar pela arte oficial quando houver.
 * ========================================================================= */

export const event = {
  name: "Circuito Verão 2027",
  shortName: "Circuito Verão",
  /** Assinatura institucional (manual 05.2). */
  tagline: "O verão em movimento.",
  season: "2027",
  /** O que está confirmado sobre o calendário: o mês. */
  period: "Janeiro de 2027",
  region: "Litoral do Paraná",
  state: "PR",
  organizer: {
    name: "Thomé & Santos — Eventos Esportivos",
    shortName: "Thomé & Santos",
    url: "https://www.thomeesantos.com.br",
    email: "contato@thomeesantos.com.br",
    instagram: "https://www.instagram.com/thomeesantos/",
  },

  /**
   * Assinatura principal em amarelo — a versão para fundo roxo (manual 02.6,
   * "negativa"). Vetor oficial do kit, já na paleta. O `alt` vem vazio porque
   * o link em volta declara o nome do evento.
   */
  logo: {
    src: "/images/cv-logo-amarelo.svg",
    alt: "",
    width: 708,
    height: 322,
  } satisfies Media,

  /** O sol isolado: assinatura reduzida abaixo de 140px (manual 02.5). */
  sun: {
    src: "/images/cv-sol-amarelo.svg",
    alt: "",
    width: 193,
    height: 193,
  } satisfies Media,

  /** Foto do hero — a mesma cena da capa do deck e do save the date. */
  hero: {
    src: "/images/hero-corredora-por-do-sol.webp",
    alt: "Corredora com a camiseta do Circuito Verão em silhueta contra o sol nascendo na orla",
    width: 2400,
    height: 1350,
  } satisfies Media,

  /**
   * Compartilhamento (1200×630, JPG — WhatsApp e X não mostram WebP). Gerada
   * da foto do hero com a assinatura. PENDÊNCIA 9: trocar pela arte oficial.
   */
  ogImage: {
    src: "/images/og-circuito-verao.jpg",
    alt: "Circuito Verão — corredora em silhueta contra o sol nascendo na orla",
    width: 1200,
    height: 630,
  } as Media | null,
};

/* ---------------------------------------------------------------------------
 * As três etapas
 * ------------------------------------------------------------------------- */

/**
 * Ordem e nomes do manual (05.3): Etapa 01 Guaratuba, 02 Caiobá, 03 Praia de
 * Leste. Município de cada uma, do deck (slide 04). Tagline e impacto local,
 * do deck. São três eventos independentes (deck, slide 03): cada um tem a
 * própria data, o próprio link de venda e o próprio regulamento.
 *
 * Para publicar uma data: preencha `date` com o ISO (fuso -03:00). O rótulo,
 * a ficha da etapa, o FAQ e o JSON-LD passam a exibi-la sozinhos.
 */
export const etapas: Etapa[] = [
  {
    slug: "guaratuba",
    number: "01",
    name: "Guaratuba",
    city: "Guaratuba",
    tagline: "Esporte, natureza e turismo em movimento.",
    description:
      "A baía, a ponte e o mar no mesmo cenário. A etapa de Guaratuba valoriza a paisagem e estimula a hotelaria, a gastronomia, o comércio e os serviços de lazer da cidade.",
    date: null,
    startTime: null,
    venue: null,
    distances: ["5 km", "10 km"],
    registrationUrl: null,
    media: {
      src: "/images/etapa-guaratuba.webp",
      alt: "Vista aérea da ponte estaiada de Guaratuba sobre a baía, com o morro ao fundo",
      width: 1500,
      height: 1000,
    },
  },
  {
    slug: "caioba",
    number: "02",
    name: "Caiobá",
    city: "Matinhos",
    tagline: "Energia, movimento e experiências à beira-mar.",
    description:
      "Estrutura turística consolidada e a orla mais movimentada do litoral. Em Caiobá, a corrida se integra à convivência e ao entretenimento — é aqui que fica o palco do Verão Maior.",
    date: null,
    startTime: null,
    venue: null,
    distances: ["5 km", "10 km"],
    registrationUrl: null,
    media: {
      src: "/images/etapa-caioba.webp",
      alt: "Orla de Caiobá vista do alto, com o mar à esquerda e os prédios junto à praia",
      width: 1050,
      height: 589,
    },
  },
  {
    slug: "praia-de-leste",
    number: "03",
    name: "Praia de Leste",
    city: "Pontal do Paraná",
    tagline: "Um encontro entre famílias, esporte e comunidade.",
    description:
      "Praia larga, clima de bairro e gente que se conhece pelo nome. Em Praia de Leste, a etapa impulsiona a economia de proximidade: pequenos negócios, alimentação e hospedagem.",
    date: null,
    startTime: null,
    venue: null,
    distances: ["5 km", "10 km"],
    registrationUrl: null,
    media: {
      src: "/images/etapa-praia-de-leste.webp",
      alt: "Vista aérea da faixa de areia de Praia de Leste, com a vegetação de restinga e o mar",
      width: 1280,
      height: 719,
    },
  },
];

export const getEtapa = (slug: string) => etapas.find((e) => e.slug === slug) ?? null;

/** "Sábado, 24 de janeiro de 2027" ou o período confirmado. */
export const etapaDateLabel = (etapa: Etapa) =>
  etapa.date ? formatEventDate(etapa.date) : `${event.period} · data a definir`;

/** "24 jan" ou "Jan/2027". */
export const etapaDateShort = (etapa: Etapa) =>
  etapa.date ? formatEventDateShort(etapa.date) : "Jan/2027";

/* ---------------------------------------------------------------------------
 * URL do site
 * ------------------------------------------------------------------------- */

/**
 * PENDÊNCIA 7: domínio ainda não definido. Enquanto `NEXT_PUBLIC_SITE_URL`
 * não for configurada, vale o domínio de produção que a própria Vercel expõe
 * (`NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL`, hoje circuito-verao.vercel.app).
 * Antes, o fallback era um subdomínio que não existe no DNS: canonical,
 * sitemap e a miniatura do WhatsApp apontavam para o nada.
 */
const fallbackSiteUrl = "https://circuito-verao.vercel.app";

/**
 * Normaliza `NEXT_PUBLIC_SITE_URL`: vazia vale como ausente, host sem
 * protocolo ganha https://, barra final sai.
 */
function resolveSiteUrl(raw: string | undefined) {
  const value = raw?.trim();
  if (!value) return fallbackSiteUrl;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  return withProtocol.replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL,
);

export const seoTitle = "Circuito Verão 2027 · Corridas no Litoral do Paraná";

export const seoDescription =
  "Circuito Verão 2027: três corridas de rua de 5 e 10 km no litoral do Paraná — Guaratuba, Caiobá e Praia de Leste — em janeiro, dentro do Verão Maior Paraná. Organização Thomé & Santos.";

/* ---------------------------------------------------------------------------
 * CTA de inscrição
 * ------------------------------------------------------------------------- */

/**
 * Antes da venda, o botão recolhe o contato de quem quer o aviso. Quando uma
 * etapa abrir, ela ganha `registrationUrl` e o CTA DAQUELA etapa vira
 * "Inscreva-se" (ver `etapaCta`); o do circuito continua levando à lista
 * enquanto alguma etapa estiver fechada.
 */
export const registrationCta = {
  label: "Quero ser avisado",
  href: "/lista-de-espera",
  note: "As inscrições ainda não abriram. Entre na lista de espera e receba o aviso de abertura de cada etapa por e-mail e WhatsApp.",
} satisfies Cta;

export const etapaCta = (etapa: Etapa): Cta =>
  etapa.registrationUrl
    ? {
        label: "Inscreva-se",
        href: etapa.registrationUrl,
        note: "Você vai para a página oficial de inscrição da Thomé & Santos.",
      }
    : {
        label: "Quero ser avisado",
        href: `/lista-de-espera?etapa=${etapa.slug}`,
        note: `As inscrições da etapa ${etapa.name} ainda não abriram. Entre na lista e receba o aviso de abertura.`,
      };

/* ---------------------------------------------------------------------------
 * Regulamento (fonte viva no Google Docs, sem transcrição)
 * ------------------------------------------------------------------------- */

/** PENDÊNCIA 6: sem documento publicado, a página entra em estado vazio. */
export const regulamentoSource = {
  docId: null as string | null,
  exportUrl: null as string | null,
  viewUrl: null as string | null,
} as const;

export const regulamentoExportUrl = regulamentoSource.docId
  ? `https://docs.google.com/document/d/${regulamentoSource.docId}/export?format=txt`
  : null;

export const regulamentoPage = {
  intro: {
    eyebrow: "Regulamento oficial",
    title: "O documento do circuito",
    description:
      "O texto abaixo é o regulamento oficial do Circuito Verão, carregado direto do Google Docs. Qualquer ajuste feito pela organização no documento aparece aqui — sem cópia intermediária.",
  } satisfies SectionIntro,
  sourceNote: "Fonte: documento oficial no Google Docs, editável pela organização.",
  emptyState: {
    eyebrow: "Regulamento oficial",
    title: "Regulamento a publicar",
    description:
      "A organização ainda não publicou o regulamento do Circuito Verão 2027. Quando publicar, o documento aparece aqui na íntegra. Até lá, entre na lista de espera para receber o aviso.",
  } satisfies SectionIntro,
} as const;

/* ---------------------------------------------------------------------------
 * Hero
 * ------------------------------------------------------------------------- */

export const hero = {
  eyebrow: `${event.organizer.shortName} · ${event.region} · ${event.period}`,
  /**
   * A assinatura institucional (manual 05.2) em duas linhas de cartaz. Cada
   * linha precisa caber numa linha real no teto do clamp — se o navegador
   * quebrar dentro da máscara, as linhas sobem juntas e o reveal se perde.
   */
  headlineLines: [
    [{ text: "O verão" }],
    [{ text: "em movimento", accent: true }, { text: "." }],
  ] satisfies HeadlineLine[],
  /** O <h1>: o que a página é. */
  headline: event.name,
  subheadline:
    "Três praias. Três desafios. Uma temporada inteira de experiências: corridas de 5 e 10 km em Guaratuba, Caiobá e Praia de Leste.",
  scrollHint: "Role para conhecer as etapas",
  marquee: [
    "O VERÃO EM MOVIMENTO",
    "GUARATUBA",
    "CAIOBÁ",
    "PRAIA DE LESTE",
    "5 KM",
    "10 KM",
    "CORRA. DESCUBRA. VIVA.",
  ],
};

/* ---------------------------------------------------------------------------
 * Manifesto
 * ------------------------------------------------------------------------- */

export const manifesto = {
  intro: {
    eyebrow: "O conceito",
    title: "O verão é a estação dos encontros",
  } satisfies SectionIntro,
  paragraphs: [
    "O Circuito Verão conecta esporte, turismo, entretenimento e desenvolvimento econômico em três dos destinos mais importantes do litoral paranaense.",
    "Cada etapa transforma a corrida em um convite para descobrir a cidade, movimentar a economia local e viver o fim de semana com família e amigos.",
  ],
  closing: "Mais do que uma competição: uma plataforma de experiências.",
  media: {
    src: "/images/manifesto-orla.webp",
    alt: "Duas corredoras com a camiseta amarela do Circuito Verão na orla, entre coqueiros e prédios",
    width: 1600,
    height: 1600,
  } satisfies Media,
};

/* ---------------------------------------------------------------------------
 * Etapas (seção da home)
 * ------------------------------------------------------------------------- */

export const etapasSection = {
  intro: {
    eyebrow: "As etapas",
    title: "Três destinos. Uma assinatura.",
    description:
      "Três eventos independentes na mesma temporada. Cada etapa tem a sua data e as suas inscrições — corra uma, duas ou as três.",
  } satisfies SectionIntro,
  cardCta: "Conhecer a etapa",
};

/* ---------------------------------------------------------------------------
 * Números
 * ------------------------------------------------------------------------- */

/** Deck, slide 03 — "metas de planejamento para o circuito completo". */
export const numbers = {
  eyebrow: "O circuito em números",
  items: [
    { id: "etapas", value: "3", label: "Etapas", detail: "Guaratuba, Caiobá e Praia de Leste, em fins de semana diferentes." },
    { id: "atletas", value: "3.000", label: "Atletas previstos · meta", detail: "Mil atletas por etapa, em provas de 5 e 10 km." },
    { id: "municipios", value: "3", label: "Municípios", detail: "Guaratuba, Matinhos e Pontal do Paraná." },
  ] satisfies StatItem[],
  note: "Metas de planejamento para o circuito completo.",
};

/* ---------------------------------------------------------------------------
 * O fim de semana (timeline)
 * ------------------------------------------------------------------------- */

/** Deck, slide 06. */
export const weekend = {
  intro: {
    eyebrow: "Muito além da linha de chegada",
    title: "Um fim de semana inteiro na praia",
    description:
      "Cada inscrição é uma família viajando. A corrida é o centro de um fim de semana que começa antes da largada e termina na areia.",
  } satisfies SectionIntro,
  steps: [
    { id: "antes", phase: "Antes", title: "Kit na orla", detail: "Retirada na própria orla, já no clima do Verão Maior." },
    { id: "vespera", phase: "Véspera", title: "Preparação", detail: "Os estabelecimentos de alimentação e conveniência da cidade em movimento." },
    { id: "prova", phase: "Prova", title: "Largada na orla", detail: "Atletas e famílias reunidos no cartão-postal da cidade." },
    { id: "depois", phase: "Depois", title: "Praia, mesa e lazer", detail: "Gastronomia, praia e atividades para as famílias." },
  ] satisfies TimelineStep[],
};

/* ---------------------------------------------------------------------------
 * Verão Maior Paraná
 * ------------------------------------------------------------------------- */

/** Deck, slides 05 e 07. */
export const veraoMaior = {
  intro: {
    eyebrow: "Em conjunto com o Verão Maior Paraná",
    title: "Três fins de semana dentro do Verão Maior",
    description:
      "As etapas acontecem junto com a programação do Verão Maior, que tem shows em Matinhos e Pontal do Paraná de 8 a 31 de janeiro de 2027. Você corre de manhã e fica para a festa.",
  } satisfies SectionIntro,
  stat: {
    id: "verao-maior-2026",
    value: "2,56 mi",
    label: "Pessoas nos shows do Verão Maior em 2026",
    detail:
      "O maior público da história do festival, em cinco fins de semana. Fonte: Governo do Paraná, 09/02/2026 — soma de públicos dos shows, não de pessoas únicas.",
  } satisfies StatItem,
  media: {
    src: "/images/pelotao-orla.webp",
    alt: "Pelotão de corredores com a camiseta do Circuito Verão na avenida da orla",
    width: 1600,
    height: 1600,
  } satisfies Media,
};

/* ---------------------------------------------------------------------------
 * Pilares e legado
 * ------------------------------------------------------------------------- */

/** Deck, slide 10 — seis itens: a grade de 3 colunas fecha em duas linhas. */
export const legado = {
  intro: {
    eyebrow: "Um legado para além das pistas",
    title: "Ocupação positiva da orla, com a comunidade dentro",
  } satisfies SectionIntro,
  items: [
    { id: "habitos", icon: "heart", label: "Hábitos saudáveis", detail: "Ações de incentivo à atividade física." },
    { id: "familias", icon: "smile", label: "Crianças e famílias", detail: "Recreação e convivência em família." },
    { id: "grupos", icon: "users", label: "Grupos de corrida locais", detail: "Assessorias e grupos das cidades-sede." },
    { id: "praias", icon: "wave", label: "Praias preservadas", detail: "Descarte correto e ações educativas." },
    { id: "solidarias", icon: "hand", label: "Ações solidárias", detail: "Parcerias com entidades das sedes." },
    { id: "fornecedores", icon: "bag", label: "Fornecedores regionais", detail: "Prioridade a empreendedores locais." },
  ] satisfies IconItem[],
};

/* ---------------------------------------------------------------------------
 * Lista de espera
 * ------------------------------------------------------------------------- */

export const waitlist = {
  intro: {
    eyebrow: "Lista de espera",
    title: "Seja o primeiro a saber",
    description:
      "As inscrições ainda não abriram. Deixe o seu contato, escolha as etapas que quer correr e receba o aviso de abertura antes de todo mundo.",
  } satisfies SectionIntro,
  benefits: [
    "Aviso de abertura de cada etapa por e-mail e WhatsApp",
    "Acesso ao primeiro lote assim que a venda abrir",
    "Datas, percursos e kit em primeira mão",
  ],
  fields: {
    name: "Nome completo",
    email: "E-mail",
    whatsapp: "WhatsApp",
    whatsappPlaceholder: "(41) 99999-9999",
    city: "Cidade onde mora",
    etapas: "Quais etapas você quer correr?",
    distance: "Distância de interesse",
  },
  distances: [
    { id: "5k", value: "5 km", label: "5 km", detail: "para começar ou acelerar" },
    { id: "10k", value: "10 km", label: "10 km", detail: "o desafio da orla" },
    { id: "indeciso", value: "Ainda não sei", label: "Ainda não sei", detail: "decido depois" },
  ],
  cities: [
    "Curitiba",
    "São José dos Pinhais",
    "Guaratuba",
    "Matinhos",
    "Pontal do Paraná",
    "Paranaguá",
    "Ponta Grossa",
    "Joinville",
  ],
  consent: {
    notice: "Quero receber o aviso de abertura das inscrições por e-mail e WhatsApp.",
    partners: "Aceito receber novidades de parceiros e patrocinadores do Circuito Verão.",
  },
  privacy: {
    text: "Seus dados são usados só para avisar sobre o Circuito Verão, conforme a nossa",
    linkLabel: "Política de Privacidade",
    href: "/politica-de-privacidade",
  },
  submitLabel: "Quero ser avisado",
  sendingLabel: "Enviando…",
  success: {
    title: "Você está na lista",
    text: "Assim que as inscrições abrirem, você recebe o aviso por e-mail e WhatsApp. Até a largada!",
  },
  errors: {
    name: "Escreva nome e sobrenome.",
    email: "Confira o e-mail — falta algo nele.",
    whatsapp: "Informe o WhatsApp com DDD.",
    city: "Informe a sua cidade.",
    etapas: "Escolha pelo menos uma etapa.",
    distance: "Escolha uma distância.",
    notice: "Marque para receber o aviso de abertura.",
    submit: "Não conseguimos enviar agora. Tente de novo em instantes.",
  },
  page: {
    description:
      "Entre na lista de espera do Circuito Verão 2027 e receba o aviso de abertura das inscrições de Guaratuba, Caiobá e Praia de Leste.",
    backCta: { label: "Voltar para o circuito", href: "/" } satisfies Cta,
  },
};

/* ---------------------------------------------------------------------------
 * FAQ
 * ------------------------------------------------------------------------- */

export const faq = {
  intro: {
    eyebrow: "Dúvidas",
    title: "Perguntas frequentes",
  } satisfies SectionIntro,
  items: [
    {
      id: "quando",
      question: "Quando acontece o Circuito Verão?",
      answer:
        "Em janeiro de 2027, em três fins de semana diferentes — um para cada etapa. As datas de cada cidade serão anunciadas em breve; quem está na lista de espera recebe primeiro.",
    },
    {
      id: "etapas",
      question: "Quais são as etapas?",
      answer:
        "Etapa 01 Guaratuba, Etapa 02 Caiobá (Matinhos) e Etapa 03 Praia de Leste (Pontal do Paraná).",
    },
    {
      id: "distancias",
      question: "Quais são as distâncias?",
      answer: "Cada etapa tem provas de 5 km e de 10 km.",
    },
    {
      id: "varias",
      question: "Posso correr mais de uma etapa?",
      answer:
        "Pode. São três eventos independentes na mesma temporada, cada um com a sua inscrição. Corra uma, duas ou as três.",
    },
    {
      id: "inscricao",
      question: "As inscrições já estão abertas?",
      answer:
        "Ainda não. Entre na lista de espera e escolha as etapas que quer correr: você recebe o aviso de abertura de cada uma por e-mail e WhatsApp.",
    },
    {
      id: "kit",
      question: "Onde retiro o kit?",
      answer:
        "Na própria orla da cidade da etapa. Local, datas e horários de retirada saem com o regulamento de cada etapa.",
    },
    {
      id: "verao-maior",
      question: "O que é o Verão Maior Paraná?",
      answer:
        "É a programação de verão do Governo do Paraná no litoral, com shows em Matinhos e Pontal do Paraná de 8 a 31 de janeiro de 2027. As etapas do Circuito Verão acontecem dentro desse período.",
    },
    {
      id: "organizacao",
      question: "Quem organiza?",
      answer:
        "A Thomé & Santos Eventos Esportivos, de Curitiba — a mesma organização da Meia Maratona Internacional de Curitiba, da Corrida Verde e do Circuito KM1.",
    },
  ] satisfies FaqItem[],
};

/* ---------------------------------------------------------------------------
 * CTA final
 * ------------------------------------------------------------------------- */

/** Deck, slide 12. */
export const finalCta = {
  eyebrow: "Circuito Verão Thomé & Santos",
  lines: [
    [{ text: "Três provas." }],
    [{ text: "Três fins de semana." }],
    [{ text: "Milhares de histórias", accent: true }, { text: "." }],
  ] satisfies HeadlineLine[],
  description: "O verão que movimenta pessoas, cidades e oportunidades.",
};

/* ---------------------------------------------------------------------------
 * Página de etapa
 * ------------------------------------------------------------------------- */

export const etapaPage = {
  racesIntro: {
    eyebrow: "As provas",
    title: "Escolha a sua distância",
  } satisfies SectionIntro,
  /**
   * Os dois cards de prova, iguais nas três etapas. Sem trajeto (`from`/`to`)
   * e sem horário: nada disso foi publicado (PENDÊNCIA 4).
   */
  races: [
    {
      id: "5k",
      eyebrow: "Prova",
      icon: "run",
      title: "Corrida de rua",
      badge: "5 KM",
      description: "Para quem está começando, para quem quer acelerar e para correr com a família.",
      meta: ["Percurso na orla · traçado a publicar"],
    },
    {
      id: "10k",
      eyebrow: "Prova",
      icon: "flag",
      title: "Corrida de rua",
      badge: "10 KM",
      description: "O desafio da orla: dez quilômetros com o mar ao lado.",
      meta: ["Percurso na orla · traçado a publicar"],
    },
  ] satisfies CardItem[],
  aboutEyebrow: "A cidade",
  otherEtapas: {
    eyebrow: "O circuito",
    title: "As outras etapas",
  } satisfies SectionIntro,
};

/* ---------------------------------------------------------------------------
 * Navegação
 * ------------------------------------------------------------------------- */

export const mainNav: NavItem[] = [
  { label: "Etapas", href: "#etapas" },
  { label: "O fim de semana", href: "#fim-de-semana" },
  { label: "Verão Maior", href: "#verao-maior" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Marcas", href: "/marcas" },
  { label: "Regulamento", href: "/regulamento" },
];
