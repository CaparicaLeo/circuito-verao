import { Archivo } from "next/font/google";

/**
 * Tipografia do Circuito Verão, auto-hospedada por next/font (sem request
 * para fora em runtime e sem layout shift).
 *
 * O manual (04.1) define dois papéis:
 *   - GENDY: base do logotipo e voz da marca — títulos, chamadas, distâncias,
 *     números. Peso único.
 *   - ARCHIVO: apoio — textos corridos, regulamentos, legendas, rótulos
 *     (Archivo Extra Bold em caixa alta, 04.2).
 *
 * PENDÊNCIA 1: a Gendy NÃO veio no kit (05-Fontes só tem a Archivo, OFL). Até
 * chegar a webfont com licença, a chamada é a Archivo variável no eixo de
 * largura: `font-stretch: 125%` + peso 800 (ver `.headline` e `.poster-number`
 * em globals.css). Larga e geométrica, é a substituta mais próxima sem trazer
 * uma terceira família para a página.
 *
 * Para ligar a Gendy: troque `displayFont` por um `localFont` com o arquivo
 * em app/fonts/, tire o `font-stretch` das duas utilities e REMEÇA
 * `theme.metrics` (app/theme.ts) — entrelinha e máscara saem do arquivo.
 *
 * As variáveis usam o prefixo `--ff-*` de propósito: os tokens de fonte do
 * Tailwind (`--font-display`, `--font-sans`, em globals.css) apontam para
 * elas. Com o mesmo nome, a declaração do next/font sobrescreveria o token.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--ff-body",
  display: "swap",
});

/**
 * Hoje é a mesma família da de corpo (um arquivo só no navegador). A variável
 * `--ff-display` não é declarada: o token em globals.css cai em `--ff-body`.
 * Quando a Gendy chegar, declare `--ff-display` aqui e nada mais muda.
 */
export const fontVariables = archivo.variable;
