import type { HeadlineLine, IconItem, Media, SectionIntro, StatItem } from "./types";

/**
 * Página /marcas — a versão web da apresentação comercial "CIRCUITO VERÃO
 * CAIOBA+thome" (dez/2026, slides 05 a 11), para patrocinadores, prefeituras
 * e parceiros. A edição 2027 é uma etapa só, em Caiobá: entram os números da
 * etapa e de Matinhos, e saem os totais de "três/quatro etapas" e as outras
 * cidades, que a apresentação usa para 2028.
 *
 * Os números são os do deck, com a ressalva que o próprio deck faz: são
 * projeção e referência histórica, não faturamento garantido. Campo que o
 * deck deixou como "[A DEFINIR]" (seguidores e alcance nas redes) NÃO entra
 * aqui — volta quando a organização preencher.
 */
export const marcas = {
  hero: {
    eyebrow: "Oportunidades para marcas",
    lines: [
      [{ text: "Uma narrativa" }],
      [{ text: "contínua durante" }],
      [{ text: "toda a temporada", accent: true }, { text: "." }],
    ] satisfies HeadlineLine[],
    /** O <h1> da página. */
    headline: "Circuito Verão 2027 para marcas e parceiros",
    description:
      "Presença territorial, experiências ao vivo e contato com o consumidor em momentos de lazer e bem-estar, na etapa de Caiobá, em 24 de janeiro de 2027.",
    cta: "Falar com o comercial",
    media: {
      src: "/images/chegada-fita.webp",
      alt: "Corredora com a camiseta do Circuito Verão rompendo a fita de chegada ao pôr do sol",
      width: 1800,
      height: 1013,
    } satisfies Media,
  },

  /** Deck, slide 07. */
  audience: {
    intro: {
      eyebrow: "Quem estará na orla · Verão Maior Paraná",
      title: "A orla mais cheia do ano",
      description:
        "O palco do Verão Maior em Caiobá recebeu cerca de 452 mil pessoas por fim de semana em 2026. É esse o público na orla no fim de semana da etapa.",
    } satisfies SectionIntro,
    lead: {
      id: "total",
      value: "2,56 mi",
      label: "Pessoas nos shows do Verão Maior Paraná · edição 2026",
      detail: "Em cinco fins de semana. O maior público da história do festival.",
    } satisfies StatItem,
    cities: [
      { id: "matinhos", value: "2,26 mi", label: "Matinhos · palco em Caiobá", detail: "Cerca de 452 mil por fim de semana." },
    ] satisfies StatItem[],
    source:
      "Fonte: Governo do Paraná, 09/02/2026. A média por fim de semana é cálculo próprio (público de Matinhos dividido por cinco fins de semana). Soma de públicos dos shows, não de pessoas únicas.",
  },

  /** Apresentação, slides 08 e 09 — os números de uma etapa. */
  impact: {
    intro: {
      eyebrow: "Projeção",
      title: "Movimentação econômica potencial",
    } satisfies SectionIntro,
    items: [
      { id: "etapa", value: "R$ 0,9 a 1,5 mi", label: "Na etapa de Caiobá", detail: "Em despesas de visitantes vinculadas à etapa." },
      { id: "atletas", value: "1.000", label: "Atletas previstos · meta", detail: "Cada um com cerca de dois acompanhantes." },
      { id: "base", value: "130 mil", label: "Base histórica de inscritos", detail: "Pessoas na base da Thome & Santos." },
      { id: "contatos", value: "78 mil", label: "Contatos que recebem o calendário", detail: "Aceitaram receber as provas da Thome & Santos." },
    ] satisfies StatItem[],
    premises:
      "Premissas: 1.000 atletas na etapa, 2 acompanhantes por atleta, 2 dias de consumo, R$ 150 a 250 por pessoa por dia. Não é faturamento garantido nem impacto líquido, e não soma o público do Verão Maior.",
  },

  /** Apresentação, slide 11 — seis formatos: a grade de 3 fecha em duas linhas. */
  opportunities: {
    intro: {
      eyebrow: "Formatos",
      title: "Da preparação à conquista da medalha",
    } satisfies SectionIntro,
    items: [
      { id: "sampling", icon: "gift", label: "Sampling", detail: "Produto na mão do atleta e da família." },
      { id: "exposicao", icon: "box", label: "Exposição de produtos", detail: "Vitrine física na arena da etapa." },
      { id: "arenas", icon: "flag", label: "Ativações nas arenas", detail: "Sua marca na largada e na chegada." },
      { id: "digital", icon: "monitor", label: "Campanhas digitais", detail: "Comunicação antes, durante e depois da prova." },
      { id: "experiencias", icon: "star", label: "Experiências interativas", detail: "Contato direto em clima de lazer." },
      { id: "audiovisual", icon: "video", label: "Conteúdo audiovisual", detail: "Produção de imagens na orla." },
    ] satisfies IconItem[],
  },

  /** Deck, slide 06 — "quem recebe esse consumo". */
  economy: {
    eyebrow: "Quem recebe esse consumo",
    items: [
      "Hotéis e pousadas",
      "Imóveis de temporada",
      "Restaurantes",
      "Supermercados",
      "Farmácias",
      "Postos",
    ],
  },

  lead: {
    intro: {
      eyebrow: "Fale com a gente",
      title: "Leve a sua marca para a orla",
      description:
        "Conte o que a sua marca procura. O comercial da Thome & Santos responde com as cotas e os formatos disponíveis para 2027.",
    } satisfies SectionIntro,
    fields: {
      name: "Seu nome",
      company: "Empresa",
      email: "E-mail",
      phone: "Telefone / WhatsApp",
      message: "O que você procura?",
      messagePlaceholder: "Ex.: sampling na chegada, ativação na arena, conteúdo…",
    },
    submitLabel: "Enviar",
    sendingLabel: "Enviando…",
    success: {
      title: "Recebemos o seu contato",
      text: "O comercial da Thome & Santos responde em até dois dias úteis.",
    },
    errors: {
      name: "Informe o seu nome.",
      company: "Informe a empresa.",
      email: "Confira o e-mail — falta algo nele.",
      submit: "Não conseguimos enviar agora. Escreva para contato@thomeesantos.com.br.",
    },
    privacy: "Usamos estes dados só para responder ao seu contato.",
  },
};
