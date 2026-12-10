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
 *   1. Apresentação "CIRCUITO VERÃO CAIOBA+thome" (dez/2026, PDF na raiz do
 *      repositório) — a edição 2027 tem UMA etapa, em Caiobá (Matinhos), em
 *      24/01/2027, com provas de 5 e 10 km. Confirmado também pela organização.
 *      As outras cidades e as quatro etapas da apresentação são de 2028 e não
 *      entram no site;
 *   2. Manual de Marca 2027 (Davis von Randow) — nome, voz, pilares;
 *   3. Percurso dos 5 km no Strava (rota 3565851729344728950, "5KM CIRCUITO
 *      VERÃO - CAIOBÁ").
 *
 * PENDÊNCIAS (o que a Thomé & Santos ainda não confirmou — fica null e o
 * componente cai no estado vazio; NADA de palpite):
 *   1. Webfont da Gendy (ver app/fonts.ts).
 *   2. Link de inscrição (ticketeria). Até lá, todo CTA leva à lista de espera.
 *   3. Local de largada/arena e horário. A data (24/01/2027) está confirmada;
 *      o horário não, por isso `date` guarda só o dia.
 *   4. Percurso dos 10 km.
 *   5. Preço e lotes.
 *   6. Regulamento (Google Docs) — mesmo mecanismo da Corrida Verde.
 *   7. Domínio de produção (ver `fallbackSiteUrl`).
 *   8. Imagem de compartilhamento: a atual foi montada aqui (foto do hero +
 *      assinatura); trocar pela arte oficial quando houver.
 * ========================================================================= */

export const event = {
  name: "Circuito Verão 2027",
  shortName: "Circuito Verão",
  /** Assinatura institucional (manual 05.2). */
  tagline: "O verão em movimento.",
  season: "2027",
  /** A data da etapa por extenso, para eyebrow e rótulos. */
  period: "24 de janeiro de 2027",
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
 * A etapa
 * ------------------------------------------------------------------------- */

/**
 * A edição 2027 tem uma etapa só, em Caiobá (apresentação de dez/2026). A
 * estrutura continua sendo uma lista porque o circuito cresce em 2028: quando
 * entrar outra etapa, ela entra aqui e as páginas, o formulário e o JSON-LD
 * passam a mostrá-la sozinhos.
 *
 * `date` guarda só o dia ("2027-01-24"): o horário de largada não foi
 * confirmado (PENDÊNCIA 3), e um ISO com hora afirmaria uma que ninguém deu.
 */
export const etapas: Etapa[] = [
  {
    slug: "caioba",
    number: "01",
    name: "Caiobá",
    city: "Matinhos",
    tagline: "Energia, movimento e experiências à beira-mar.",
    description:
      "Estrutura turística consolidada e a orla mais movimentada do litoral. Em Caiobá, a corrida se integra à convivência e ao entretenimento — é aqui que fica o palco do Verão Maior.",
    date: "2027-01-24",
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
];

export const getEtapa = (slug: string) => etapas.find((e) => e.slug === slug) ?? null;

/** "24 de janeiro de 2027", ou "data a definir" para etapa sem data. */
export const etapaDateLabel = (etapa: Etapa) =>
  etapa.date ? formatEventDate(etapa.date) : "Data a definir";

/** "24/01/2027", ou "A definir". */
export const etapaDateShort = (etapa: Etapa) =>
  etapa.date ? formatEventDateShort(etapa.date) : "A definir";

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

export const seoTitle = "Circuito Verão 2027 · Corrida em Caiobá, 24 de janeiro";

export const seoDescription =
  "Circuito Verão 2027 em Caiobá, Matinhos (PR): corridas de rua de 5 e 10 km em 24 de janeiro de 2027, dentro do Verão Maior Paraná. Organização Thomé & Santos.";

/* ---------------------------------------------------------------------------
 * CTA de inscrição
 * ------------------------------------------------------------------------- */

/**
 * Antes da venda, o botão recolhe o contato de quem quer o aviso. Quando a
 * venda abrir, a etapa ganha `registrationUrl` e o CTA dela vira
 * "Inscreva-se" (ver `etapaCta`).
 */
export const registrationCta = {
  label: "Quero ser avisado",
  href: "/lista-de-espera",
  note: "As inscrições ainda não abriram. Entre na lista de espera e receba o aviso de abertura por e-mail e WhatsApp.",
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
  /** Texto da organização para a home (dez/2026): o bordão e o parágrafo. */
  subheadline: [
    "Um destino. Dois desafios. Infinitas experiências.",
    "O Circuito Verão desembarca em Caiobá, celebrando o litoral paranaense com corridas de 5 e 10 km, em uma experiência que conecta esporte, energia e o melhor da estação.",
  ],
  scrollHint: "Role para conhecer a etapa",
  /**
   * Faixa amarela que roda sob o hero. Pedido da organização (dez/2026): as
   * quatro cidades do litoral, nesta ordem. É a única menção a cidades além
   * de Matinhos no site — o resto fala só da etapa de Caiobá.
   */
  marquee: ["PONTAL DO PARANÁ", "GUARATUBA", "MATINHOS", "PARANAGUÁ"],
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
    "O Circuito Verão conecta esporte, turismo, entretenimento e desenvolvimento econômico em um dos destinos mais importantes do litoral paranaense.",
    "A prova vira um convite para descobrir Caiobá, movimentar a economia local e viver o fim de semana com família e amigos.",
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
 * A etapa (seção da home)
 * ------------------------------------------------------------------------- */

export const etapasSection = {
  intro: {
    eyebrow: "A etapa",
    title: "Um destino. Dois desafios.",
    description:
      "Caiobá recebe o Circuito Verão em 24 de janeiro de 2027, com provas de 5 e 10 km na orla.",
  } satisfies SectionIntro,
  cardCta: "Conhecer a etapa",
};

/* ---------------------------------------------------------------------------
 * Números
 * ------------------------------------------------------------------------- */

/** Apresentação: data e sede (slide 05) e a premissa de 1.000 atletas por etapa (slide 08). */
export const numbers = {
  eyebrow: "A etapa em números",
  items: [
    { id: "data", value: "24/01", label: "Data da prova", detail: "Domingo, 24 de janeiro de 2027, em Caiobá, Matinhos." },
    { id: "atletas", value: "1.000", label: "Atletas previstos · meta", detail: "Nas provas de 5 e 10 km." },
    { id: "distancias", value: "2", label: "Distâncias", detail: "5 km e 10 km na orla de Caiobá." },
  ] satisfies StatItem[],
  note: "Meta de planejamento da etapa.",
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

/** Apresentação, slides 05 e 07. */
export const veraoMaior = {
  intro: {
    eyebrow: "Em conjunto com o Verão Maior Paraná",
    title: "Uma corrida dentro do Verão Maior Paraná",
    description:
      "A etapa acontece junto com a programação do Verão Maior, que tem shows em Matinhos de 8 a 31 de janeiro de 2027. Você corre de manhã e fica para a festa.",
  } satisfies SectionIntro,
  stat: {
    id: "palco-caioba-2026",
    value: "2,26 mi",
    label: "Pessoas nos shows do palco de Caiobá em 2026",
    detail:
      "Cerca de 452 mil por fim de semana, em cinco fins de semana. Fonte: Governo do Paraná, 09/02/2026 — soma de públicos dos shows, não de pessoas únicas; a média por fim de semana é cálculo próprio.",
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
    { id: "grupos", icon: "users", label: "Grupos de corrida locais", detail: "Assessorias e grupos de Matinhos e da região." },
    { id: "praias", icon: "wave", label: "Praias preservadas", detail: "Descarte correto e ações educativas." },
    { id: "solidarias", icon: "hand", label: "Ações solidárias", detail: "Parcerias com entidades de Matinhos." },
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
      "As inscrições ainda não abriram. Deixe o seu contato, escolha a sua distância e receba o aviso de abertura antes de todo mundo.",
  } satisfies SectionIntro,
  benefits: [
    "Aviso de abertura das inscrições por e-mail e WhatsApp",
    "Acesso ao primeiro lote assim que a venda abrir",
    "Datas, percursos e kit em primeira mão",
  ],
  fields: {
    name: "Nome completo",
    email: "E-mail",
    whatsapp: "WhatsApp",
    whatsappPlaceholder: "(41) 99999-9999",
    city: "Cidade onde mora",
    etapas: "Qual etapa você quer correr?",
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
    "Matinhos",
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
      "Entre na lista de espera do Circuito Verão 2027 e receba o aviso de abertura das inscrições da etapa de Caiobá, em 24 de janeiro de 2027.",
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
      answer: "No domingo, 24 de janeiro de 2027. O horário de largada sai com o regulamento.",
    },
    {
      id: "onde",
      question: "Onde é a prova?",
      answer:
        "Na orla de Caiobá, em Matinhos, no litoral do Paraná. O local exato da largada e da chegada sai com o regulamento.",
    },
    {
      id: "distancias",
      question: "Quais são as distâncias?",
      answer: "São duas provas: 5 km e 10 km.",
    },
    {
      id: "percurso",
      question: "Como é o percurso?",
      answer:
        "Os 5 km vão e voltam pela orla de Caiobá; o traçado está no Strava, no card da prova. O percurso dos 10 km ainda vai ser publicado.",
    },
    {
      id: "inscricao",
      question: "As inscrições já estão abertas?",
      answer:
        "Ainda não. Entre na lista de espera e receba o aviso de abertura por e-mail e WhatsApp.",
    },
    {
      id: "kit",
      question: "Onde retiro o kit?",
      answer: "Na orla de Caiobá. Local, datas e horários de retirada saem com o regulamento.",
    },
    {
      id: "verao-maior",
      question: "O que é o Verão Maior Paraná?",
      answer:
        "É a programação de verão do Governo do Paraná no litoral, com shows em Matinhos de 8 a 31 de janeiro de 2027. A etapa de Caiobá acontece dentro desse período.",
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

/** Apresentação, slide 12. */
export const finalCta = {
  eyebrow: "Circuito Verão Thomé & Santos",
  lines: [
    [{ text: "Uma prova." }],
    [{ text: "Um fim de semana incrível." }],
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
   * Os dois cards de prova. Sem horário (PENDÊNCIA 3). Os 5 km têm o traçado
   * no Strava; os 10 km ainda não têm percurso (PENDÊNCIA 4).
   */
  races: [
    {
      id: "5k",
      eyebrow: "Prova",
      icon: "run",
      title: "Corrida de rua",
      badge: "5 KM",
      description: "Para quem está começando, para quem quer acelerar e para correr com a família.",
      meta: ["Vai e volta pela orla de Caiobá"],
      link: { label: "Ver o percurso no Strava", href: "https://www.strava.com/routes/3565851729344728950" },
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
  /** Só aparece quando houver mais de uma etapa (ver OtherEtapas). */
  otherEtapas: {
    eyebrow: "O circuito",
    title: "As outras etapas",
  } satisfies SectionIntro,
};

/* ---------------------------------------------------------------------------
 * Navegação
 * ------------------------------------------------------------------------- */

export const mainNav: NavItem[] = [
  { label: "A etapa", href: "#etapas" },
  { label: "O fim de semana", href: "#fim-de-semana" },
  { label: "Verão Maior", href: "#verao-maior" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Marcas", href: "/marcas" },
  { label: "Regulamento", href: "/regulamento" },
];
