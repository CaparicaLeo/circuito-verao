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
 *   3. Ticket Sports, evento 89257 ("CIRCUITO VERÃO - CAIOBÁ"): a venda e a
 *      largada às 06:30, que é o horário cadastrado na ticketeria;
 *   4. Percursos no Strava: 5 km (rota 3565851729344728950) e 10 km (rota
 *      3565870666570170188).
 *
 * PENDÊNCIAS (o que a Thome & Santos ainda não confirmou — fica null e o
 * componente cai no estado vazio; NADA de palpite):
 *   1. Webfont da Gendy (ver app/fonts.ts).
 *   2. Local de largada e chegada (arena).
 *   3. Preço e lotes, que ficam no Ticket Sports.
 *   4. Regulamento (Google Docs) — mesmo mecanismo da Corrida Verde.
 *   5. Domínio de produção (ver `fallbackSiteUrl`).
 *   6. Imagem de compartilhamento: a atual foi montada aqui (foto do hero +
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
    name: "Thome & Santos — Eventos Esportivos",
    shortName: "Thome & Santos",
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
 * Data e largada (06:30) como estão no Ticket Sports, que é onde a
 * organização cadastrou a prova.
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
    date: "2027-01-24T06:30:00-03:00",
    startTime: "06:30",
    venue: null,
    distances: ["5 km", "10 km"],
    registrationUrl: "https://www.ticketsports.com.br/e/CIRCUITO-VER%C3%83O-CAIOB%C3%81-89257",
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
  "Circuito Verão 2027 em Caiobá, Matinhos (PR): corridas de rua de 5 e 10 km em 24 de janeiro de 2027, dentro do Verão Maior Paraná. Organização Thome & Santos.";

/* ---------------------------------------------------------------------------
 * CTA de inscrição
 * ------------------------------------------------------------------------- */

/** Link de venda: a página da prova no Ticket Sports. */
export const registrationUrl = "https://www.ticketsports.com.br/e/CIRCUITO-VER%C3%83O-CAIOB%C3%81-89257";

/**
 * O botão de inscrição do site inteiro (hero, cabeçalho, fecho, regulamento)
 * vai direto para a ticketeria.
 */
export const registrationCta = {
  label: "Inscreva-se",
  href: registrationUrl,
  note: "Inscrições no Ticket Sports, a plataforma oficial de inscrição da prova.",
} satisfies Cta;

/**
 * CTA da página da etapa: a venda dela, quando tem; sem link de venda, o
 * contato da organização.
 */
export const etapaCta = (etapa: Etapa): Cta =>
  etapa.registrationUrl
    ? {
        label: "Inscreva-se",
        href: etapa.registrationUrl,
        note: "Inscrições no Ticket Sports, a plataforma oficial de inscrição da prova.",
      }
    : {
        label: "Fale com a gente",
        href: "/contato",
        note: `As inscrições da etapa ${etapa.name} ainda não abriram.`,
      };

/* ---------------------------------------------------------------------------
 * Regulamento (fonte viva no Google Docs, sem transcrição)
 * ------------------------------------------------------------------------- */

/**
 * Regulamento oficial, no mesmo esquema da Meia de Curitiba: a fonte é o
 * Google Doc da organização, e a página /regulamento lê o texto dele
 * (exportação pública — o doc está compartilhado por link) e se refaz
 * sozinha. Editar o doc é editar o site, em até `revalidateSeconds`.
 */
const regulamentoDocId = "1hCOcA8SbU-XR4vMjM7NX31SIDJ9AFuO3KOWqSGcBsJw";

export const regulamento = {
  docId: regulamentoDocId,
  /** Texto puro do doc: a estrutura sai da numeração, sem HTML de terceiros. */
  textUrl: `https://docs.google.com/document/d/${regulamentoDocId}/export?format=txt`,
  /** PDF gerado pelo próprio Google, sempre igual à versão atual do doc. */
  pdfUrl: `https://docs.google.com/document/d/${regulamentoDocId}/export?format=pdf`,
  /** Leitura pública do doc, para o aviso de erro. */
  viewUrl: `https://docs.google.com/document/d/${regulamentoDocId}/view`,
  /** De quanto em quanto tempo, no máximo, o site relê o doc. */
  revalidateSeconds: 300,
  intro: {
    eyebrow: "Regulamento oficial",
    title: "Regulamento",
    description:
      "As regras do Circuito Verão 2027 em Caiobá: prova, kits, inscrições, premiação, percurso e categorias. Esta página acompanha o documento oficial da organização.",
  } satisfies SectionIntro,
  pdfLabel: "Baixar em PDF",
  /** "Lido do documento oficial em 10/12/2026 14:05 · atualiza sozinho…" */
  fetchedPrefix: "Lido do documento oficial em",
  fetchedSuffix: "atualiza sozinho a cada 5 minutos",
  sectionsLabel: "Seções",
  /** Quando o Google não responde: o caminho para o documento direto. */
  unavailable: {
    title: "Não conseguimos carregar o regulamento agora.",
    text: "O texto vem direto do documento oficial da organização. Enquanto ele não responde, você pode ler o regulamento no próprio documento ou baixar o PDF.",
    cta: "Abrir o documento oficial",
  },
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
  /** Faixa sob o card: os traçados vêm de `etapaPage.races` (fonte única). */
  routesLabel: "Percursos no Strava",
  /** Mockup da camisa oficial (amarela, logo roxo), ao lado do título. */
  shirt: {
    src: "/images/camisa-circuito-verao.webp",
    alt: "Camiseta amarela do Circuito Verão com o logo roxo no peito",
    width: 1000,
    height: 1211,
  } satisfies Media,
};

/* ---------------------------------------------------------------------------
 * Números
 * ------------------------------------------------------------------------- */

/** Data e sede da apresentação (slide 05); participantes previstos do regulamento (item 1.1). */
export const numbers = {
  eyebrow: "A etapa em números",
  items: [
    { id: "data", value: "24/01", label: "Data da prova", detail: "Domingo, 24 de janeiro de 2027, largada às 06:30, em Caiobá." },
    { id: "participantes", value: "3.000", label: "Participantes previstos", detail: "Corredores e caminhantes nas provas de 5 e 10 km." },
    { id: "distancias", value: "2", label: "Distâncias", detail: "5 km e 10 km na orla de Caiobá." },
  ] satisfies StatItem[],
  note: "Segundo o regulamento oficial da prova.",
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
 * Contato
 * ------------------------------------------------------------------------- */

/**
 * Página /contato. O formulário grava uma oportunidade no CRM da Thome &
 * Santos (`POST /api/opportunities`, via app/api/oportunidades/route.ts), com
 * `source: "circuito-verao:contato"`.
 *
 * O assunto vira o `type` da oportunidade, com os valores que o CRM conhece
 * (crm_ts, OpportunityType). "Outro assunto" vai sem tipo e cai na triagem.
 */
export const contact = {
  intro: {
    eyebrow: "Contato",
    title: "Fale com a organização",
    description:
      "Dúvida sobre a prova, a inscrição ou o kit? Mande a sua mensagem e a equipe da Thome & Santos responde por e-mail.",
  } satisfies SectionIntro,
  /** E-mail direto, para quem prefere escrever. */
  emailLead: "Prefere escrever direto?",
  email: "contato@thomeesantos.com.br",
  subjects: [
    { id: "duvida", type: "duvida", label: "Dúvida sobre a prova" },
    { id: "inscricao", type: "inscricao", label: "Inscrição e pagamento" },
    { id: "patrocinio", type: "patrocinio", label: "Patrocínio e parcerias" },
    { id: "outro", type: "", label: "Outro assunto" },
  ],
  fields: {
    name: "Nome completo",
    email: "E-mail",
    phone: "WhatsApp (opcional)",
    phonePlaceholder: "(41) 99999-9999",
    subject: "Sobre o que você quer falar?",
    message: "Mensagem",
    messagePlaceholder: "Escreva aqui a sua dúvida ou o seu pedido.",
  },
  privacy: {
    text: "Usamos estes dados só para responder ao seu contato, conforme a nossa",
    linkLabel: "Política de Privacidade",
    href: "/politica-de-privacidade",
  },
  submitLabel: "Enviar mensagem",
  sendingLabel: "Enviando…",
  success: {
    title: "Mensagem enviada",
    text: "Recebemos o seu contato. A equipe da Thome & Santos responde pelo e-mail que você informou.",
  },
  errors: {
    name: "Escreva o seu nome.",
    email: "Confira o e-mail — falta algo nele.",
    phone: "Confira o número: só dígitos, espaço, parênteses e traço.",
    subject: "Escolha um assunto.",
    message: "Escreva a sua mensagem.",
    submit: "Não conseguimos enviar agora. Tente de novo ou escreva para contato@thomeesantos.com.br.",
  },
  page: {
    description:
      "Fale com a organização do Circuito Verão 2027: dúvidas sobre a prova em Caiobá, inscrição, kit e parcerias.",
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
      answer: "No domingo, 24 de janeiro de 2027, com largadas a partir das 06:30: primeiro os 10 km, depois os 5 km de corrida e os 5 km de caminhada.",
    },
    {
      id: "onde",
      question: "Onde é a prova?",
      answer:
        "Na orla de Caiobá, em Matinhos, no litoral do Paraná. O endereço exato da largada e da chegada ainda vai ser divulgado.",
    },
    {
      id: "distancias",
      question: "Quais são as distâncias?",
      answer: "São duas provas: 10 km de corrida, a partir de 16 anos, e 5 km de corrida ou caminhada, a partir de 14 anos.",
    },
    {
      id: "percurso",
      question: "Como é o percurso?",
      answer:
        "Os dois percursos são pela orla de Caiobá. Os traçados estão no Strava, nos cards de cada prova, na página da etapa.",
    },
    {
      id: "inscricao",
      question: "As inscrições já estão abertas?",
      answer: "Sim. As inscrições são feitas no Ticket Sports, a plataforma oficial de inscrição da prova.",
    },
    {
      id: "kit",
      question: "Onde retiro o kit?",
      answer: "Local, data e horário da entrega de kits ainda vão ser divulgados. Não há entrega de kit no dia da prova.",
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
        "A Thome & Santos Eventos Esportivos, de Curitiba — a mesma organização da Meia Maratona Internacional de Curitiba, da Corrida Verde e do Circuito KM1.",
    },
  ] satisfies FaqItem[],
};

/* ---------------------------------------------------------------------------
 * CTA final
 * ------------------------------------------------------------------------- */

/** Apresentação, slide 12. */
export const finalCta = {
  eyebrow: "Circuito Verão Thome & Santos",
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
   * Os dois cards de prova, cada um com o traçado no Strava.
   */
  races: [
    {
      id: "5k",
      eyebrow: "Prova",
      icon: "run",
      title: "Corrida e caminhada",
      badge: "5 KM",
      description: "Correndo ou caminhando: para quem está começando, para quem quer acelerar e para ir com a família.",
      meta: ["Corrida e caminhada · a partir de 14 anos", "Pela orla de Caiobá"],
      link: { label: "Ver o percurso no Strava", href: "https://www.strava.com/routes/3565851729344728950" },
    },
    {
      id: "10k",
      eyebrow: "Prova",
      icon: "flag",
      title: "Corrida de rua",
      badge: "10 KM",
      description: "O desafio da orla: dez quilômetros com o mar ao lado.",
      meta: ["Corrida · a partir de 16 anos · primeira largada, às 06:30", "Pela orla de Caiobá"],
      link: { label: "Ver o percurso no Strava", href: "https://www.strava.com/routes/3565870666570170188" },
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
  { label: "2028", href: "/2028" },
  { label: "Marcas", href: "/marcas" },
  { label: "Regulamento", href: "/regulamento" },
  { label: "Contato", href: "/contato" },
];
