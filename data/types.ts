/**
 * Tipos da camada de dados.
 *
 * Este projeto é do Circuito Verão e só dele: os tipos existem para dar
 * autocomplete e travar estados vazios, não para ser compatível com nenhum
 * outro site.
 */

/** Imagem com proporção declarada — o espaço é reservado, sem layout shift. */
export type Media = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Vídeo servido do próprio site (public/videos/). As fontes vão em ordem de
 * preferência; o navegador toca a primeira que entende. O pôster é o quadro que aparece antes de tocar e no lugar do vídeo
 * quando o usuário pede menos movimento; a proporção reserva o espaço.
 */
export type Video = {
  sources: { src: string; type: "video/webm" | "video/mp4" }[];
  poster: string;
  width: number;
  height: number;
  /** Descrição do que o vídeo mostra — vira o `aria-label` do player. */
  label: string;
};

/**
 * Um pedaço de headline. `accent: true` pinta o trecho de amarelo — é o
 * destaque de palavra-chave do deck.
 */
export type HeadlineSegment = { text: string; accent?: boolean };

/**
 * Headline como dado, nunca escrita direto no JSX: cada linha é uma máscara
 * de reveal, e ajustar a copy (ou a quebra de linha) é editar este arquivo.
 */
export type HeadlineLine = HeadlineSegment[];

export type Cta = {
  label: string;
  href: string;
  /** Texto auxiliar exibido abaixo do botão. */
  note?: string;
};

export type SectionIntro = {
  eyebrow?: string;
  title: string;
  description?: string;
};

/** Item do icon-grid (ativações, propósito). */
export type IconItem = {
  id: string;
  /** Chave resolvida em components/ui/Icon.tsx */
  icon: string;
  label: string;
  /** Linha de apoio sob o rótulo. Opcional porque nem todo item tem. */
  detail?: string;
};

/**
 * Card do card-list: eyebrow + ícone + título + linhas de apoio.
 *
 * `from`/`to` descrevem o trajeto da prova (de onde sai, onde chega). São os
 * dois campos que fazem a seção de percursos do evento de dois parques: sem
 * eles o card só diria o quanto, e não onde.
 */
export type CardItem = {
  id: string;
  eyebrow: string;
  icon: string;
  title: string;
  /** Número de cartaz do card (ex.: "6,7 MI"). */
  badge?: string;
  /** Linha pequena sob o número — a mesma medida em outra unidade ("10,8 km"). */
  badgeNote?: string;
  description?: string;
  /** Par Largada → Chegada. Vazio esconde a linha. */
  from?: string;
  to?: string;
  meta?: string[];
  /** Link externo no pé do card (ex.: o percurso no Strava). */
  link?: { label: string; href: string };
  featured?: boolean;
};

/** Mini-KPI da fileira abaixo do número grande. */
export type MiniKpi = {
  id: string;
  icon: string;
  label: string;
};

/**
 * Estatística de cartaz.
 *
 * `value: null` NÃO é um bug e nem vira "0" ou "—" na tela: é o estado vazio.
 * O bloco troca o número por uma frase de "a confirmar" e por um link para a
 * fonte oficial. Nenhum número que a Thomé & Santos ainda não confirmou pode
 * aparecer aqui com cara de definitivo.
 */
export type BigNumber = {
  value: number | null;
  prefix?: string;
  suffix?: string;
  caption: string;
  note?: string;
  /** Texto exibido quando `value` é null. */
  emptyState: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type NavItem = { label: string; href: string };

/**
 * Pilar de posicionamento — o que a prova é, em uma palavra de capa.
 *
 * Não são métricas e não viram número em nenhum lugar: são os eixos do discurso
 * (esporte, natureza, cidade, sustentabilidade, saúde, propósito).
 */
export type Pillar = {
  id: string;
  label: string;
  detail: string;
};

/**
 * Regulamento oficial: estrutura devolvida pelo parser de lib/regulamento.ts.
 *
 * O texto NÃO é transcrito em data/event.ts — a fonte viva vive no Google Docs
 * (ver `regulamentoSource`). Este tipo só descreve a árvore que a página
 * /regulamento renderiza, então conteúdo e marca não podem divergir: se o
 * documento mudar, muda a árvore, muda a página.
 */
export type RegulamentoItem = {
  /** Número do item no documento (ex.: "5.1"); vazio para blocos sem número. */
  number: string;
  /** Linhas do item na ordem do documento, com os espaços internos preservados
   *  (a tabela de categorias do cap. 10 depende disso para não perder as colunas). */
  lines: string[];
};

export type RegulamentoChapter = {
  /** Número do capítulo no documento (ex.: "5"). */
  number: string;
  /** Título do capítulo, em caixa alta como no original (ex.: "COMPOSIÇÃO DO KIT"). */
  title: string;
  items: RegulamentoItem[];
};

export type RegulamentoDocument = {
  /** Primeira linha do documento (o nome completo do regulamento). */
  title: string;
  /** Assinatura de data ao final ("Curitiba, 06 de abril de 2026."), se houver. */
  issuedAt: string | null;
  chapters: RegulamentoChapter[];
};
/**
 * Uma etapa do circuito. Cada etapa é um evento independente, com data, local,
 * link de venda e regulamento próprios. Em 2027 há uma só, em Caiobá.
 *
 * Campos `null` NÃO são bug: são o estado "a confirmar". O componente troca o
 * dado por um rótulo honesto ("data a definir") e nunca por um palpite.
 */
export type Etapa = {
  slug: string;
  /** "01" — a numeração do manual (05.3). */
  number: string;
  /** Como a etapa se chama ("Caiobá"). */
  name: string;
  /** Município ("Matinhos") — vai para o JSON-LD e para o eyebrow. */
  city: string;
  tagline: string;
  description: string;
  /** ISO 8601 com fuso de Brasília, só o dia ("2027-01-24") enquanto não há
   *  horário confirmado, ou null enquanto a data não for confirmada. */
  date: string | null;
  startTime: string | null;
  /** Arena / local de largada. */
  venue: string | null;
  distances: string[];
  /** Página oficial de venda; null = lista de espera. */
  registrationUrl: string | null;
  media: Media;
};

/**
 * Número de cartaz já escrito (texto, não número): "3.000", "R$ 2,7 a 4,5",
 * "2,56 mi". Para valor que anima contando, use `BigNumber`.
 */
export type StatItem = {
  id: string;
  value: string;
  label: string;
  detail?: string;
};

/** Passo da timeline do fim de semana (antes → véspera → prova → depois). */
export type TimelineStep = {
  id: string;
  /** Rótulo curto da fase ("Véspera"). */
  phase: string;
  title: string;
  detail: string;
};
