import type { HeadlineLine, IconItem, Media, SectionIntro, StatItem } from "./types";

/**
 * Página /marcas — a versão web do deck comercial "CIRCUITO VERÃO" (slides
 * 07 a 11), para patrocinadores, prefeituras e parceiros.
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
      "Presença territorial, experiências ao vivo e contato com o consumidor em momentos de lazer e bem-estar, nas três etapas do litoral do Paraná.",
    cta: "Falar com o comercial",
    media: {
      src: "/images/ponte-por-do-sol.webp",
      alt: "Ponte estaiada de Guaratuba sobre a baía ao pôr do sol, com a serra ao fundo",
      width: 2400,
      height: 1322,
    } satisfies Media,
  },

  /** Deck, slide 07. */
  audience: {
    intro: {
      eyebrow: "Quem estará na orla · Verão Maior Paraná",
      title: "A orla mais cheia do ano",
      description:
        "Nos fins de semana das etapas, a referência é de mais de 510 mil pessoas na orla, além das 9 mil do próprio circuito.",
    } satisfies SectionIntro,
    lead: {
      id: "total",
      value: "2,56 mi",
      label: "Pessoas nos shows do Verão Maior Paraná · edição 2026",
      detail: "Em cinco fins de semana. O maior público da história do festival.",
    } satisfies StatItem,
    cities: [
      { id: "matinhos", value: "2,26 mi", label: "Matinhos · palco em Caiobá", detail: "Cerca de 452 mil por fim de semana." },
      { id: "pontal", value: "304 mil", label: "Pontal do Paraná", detail: "Cerca de 61 mil por fim de semana." },
      { id: "guaratuba", value: "Arena fixa", label: "Guaratuba", detail: "Sem palco principal em 2026." },
    ] satisfies StatItem[],
    source:
      "Fonte: Governo do Paraná, 09/02/2026. Médias por fim de semana são cálculo próprio (público de cada cidade dividido por cinco fins de semana). Soma de públicos dos shows, não de pessoas únicas.",
  },

  /** Deck, slides 08 e 09. */
  impact: {
    intro: {
      eyebrow: "Projeção",
      title: "Movimentação econômica potencial",
    } satisfies SectionIntro,
    items: [
      { id: "total", value: "R$ 2,7 a 4,5 mi", label: "Nas três etapas", detail: "Estimativa de despesas diretas dos 9 mil visitantes do circuito." },
      { id: "municipio", value: "R$ 0,9 a 1,5 mi", label: "Por município", detail: "Em despesas de visitantes vinculadas à etapa de cada cidade." },
      { id: "impressoes", value: "520 mil", label: "Impactos presenciais", detail: "513 mil do Verão Maior nos fins de semana das etapas + 9 mil atletas e acompanhantes." },
      { id: "base", value: "130 mil", label: "Base histórica de inscritos", detail: "Pessoas na base da Thomé & Santos." },
    ] satisfies StatItem[],
    premises:
      "Premissas: 1.000 atletas por etapa, 2 acompanhantes por atleta, 2 dias de consumo, R$ 150 a 250 por pessoa por dia. Não é faturamento garantido nem impacto líquido, e não soma o público do Verão Maior. Uma impressão por pessoa presente; referência: público de 2026.",
  },

  /** Deck, slide 11 — seis formatos: a grade de 3 fecha em duas linhas. */
  opportunities: {
    intro: {
      eyebrow: "Formatos",
      title: "Da preparação à conquista da medalha",
    } satisfies SectionIntro,
    items: [
      { id: "sampling", icon: "gift", label: "Sampling", detail: "Produto na mão do atleta e da família." },
      { id: "exposicao", icon: "box", label: "Exposição de produtos", detail: "Vitrine física em cada cidade-sede." },
      { id: "arenas", icon: "flag", label: "Ativações nas arenas", detail: "Sua marca na largada e na chegada." },
      { id: "digital", icon: "monitor", label: "Campanhas digitais", detail: "Comunicação ao longo das três etapas." },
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
        "Conte o que a sua marca procura. O comercial da Thomé & Santos responde com as cotas e os formatos disponíveis para 2027.",
    } satisfies SectionIntro,
    fields: {
      name: "Seu nome",
      company: "Empresa",
      email: "E-mail",
      phone: "Telefone / WhatsApp",
      message: "O que você procura?",
      messagePlaceholder: "Ex.: presença nas três etapas, sampling na chegada, conteúdo…",
    },
    submitLabel: "Enviar",
    sendingLabel: "Enviando…",
    success: {
      title: "Recebemos o seu contato",
      text: "O comercial da Thomé & Santos responde em até dois dias úteis.",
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
