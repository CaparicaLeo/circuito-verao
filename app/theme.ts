/**
 * Tema do Circuito Verão 2027 — ÚNICA fonte dos hexes de marca do projeto.
 *
 * Regra do projeto: nenhum hex de marca fora daqui. Os tokens abaixo são
 * emitidos como custom properties `--cv-*` no <html> (ver `themeCss`), e o
 * `@theme` de app/globals.css apenas aponta para elas. Trocar uma cor aqui
 * muda o site inteiro; o CSS não precisa ser editado.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * PALETA DA IDENTIDADE (Manual de Marca 2027, Davis von Randow — 03.1)
 *
 *   roxo obsidiano .. #3C1951 → BASE DOMINANTE (60%): hero, header, rodapé e
 *                      a maior parte das seções. "O instante que antecede a
 *                      largada."
 *   amarelo sol ..... #F8CF35 → destaque (30%): sol, números, chamadas,
 *                      botão, chapa de impacto. "A energia que rompe a
 *                      penumbra."
 *   neutro claro .... #F5F1E6 → respiro (10%): seções de leitura longa
 *                      (manifesto, FAQ). Medido na página de anatomia do
 *                      manual (o manual nomeia o papel, não o hex).
 *
 * "Roxo conduz. Amarelo acende." (03.2). A página é roxa com intervalos: o
 * neutro entra onde há texto corrido, o amarelo entra como chapa uma ou duas
 * vezes — mais que isso e ele deixa de acender e vira fundo.
 *
 * Tons de APOIO (aparecem nos SVGs do manual, nas composições e no grafismo):
 *   roxoCrepusculo .. #5A2F73 → o roxo do padrão de sóis; aqui é o degrau
 *                      sobre o roxo (card, hover) e o TEXTO de destaque
 *                      sobre o claro.
 *   lilas ........... #E4D8EC → o intervalo claro entre seções neutras.
 *
 * DERIVADA, não enviada:
 *   roxoFundo ....... #2B1039 = roxo obsidiano escurecido ~28%: bloco sobre
 *                      bloco no header e no rodapé.
 *
 * COMBINAÇÕES (03.3) — o manual proíbe duas e o tema segue:
 *   NÃO amarelo sobre branco/claro · NÃO branco sobre amarelo.
 *   Por isso, sobre o neutro e o lilás, o "amarelo de texto"
 *   (`accent-ink`) vira o roxo crepúsculo; o amarelo só aparece no claro
 *   como PREENCHIMENTO (botão, marcador) com texto roxo por cima.
 *
 * Contraste WCAG medido com a fórmula padrão:
 *   amarelo sobre roxo 9.63:1 · amarelo sobre roxoFundo 11.30:1
 *   amarelo sobre crepúsculo 6.69:1 · neutro sobre roxo 12.83:1
 *   crepúsculo sobre neutro 8.91:1 · crepúsculo sobre lilás 7.34:1
 *   roxo sobre amarelo 9.63:1 (texto do botão e da chapa de impacto)
 *
 * Os SVGs da marca (public/images/cv-*.svg) são arte oficial e guardam os
 * hexes da arte — não são recoloridos a partir daqui.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const theme = {
  colors: {
    /** Roxo obsidiano: base dominante; texto sobre o claro. */
    night: "#3C1951",
    /** Derivada: o degrau abaixo do roxo (header, rodapé). */
    nightDeep: "#2B1039",
    /** Roxo do grafismo: degrau sobre o roxo; destaque de texto no claro. */
    dusk: "#5A2F73",
    /** Amarelo raios de sol: preenchimento e texto SÓ sobre o roxo. */
    sun: "#F8CF35",
    /** Neutro claro: seções de leitura; texto sobre o roxo. */
    sand: "#F5F1E6",
    /** Lilás: intervalo entre seções claras. */
    lilac: "#E4D8EC",
    /**
     * Erro de formulário. Não é cor da identidade: é o vermelho funcional.
     * Dois valores porque o formulário mora no roxo e no claro:
     *   claro .. #A8261F — 6.28:1 no neutro, 5.18:1 no lilás;
     *   escuro . #F28B82 — 6.06:1 no roxo.
     * Só aparece junto da mensagem escrita; a cor nunca é o único sinal.
     */
    danger: "#A8261F",
    dangerOnDark: "#F28B82",
  },

  typography: {
    /**
     * Display: GENDY no manual (04.1) — "peso único: a hierarquia nasce do
     * tamanho e da cor. Nunca usar negrito simulado."
     *
     * PENDÊNCIA 1: o arquivo da Gendy não veio no kit (só a Archivo, em
     * 05-Fontes). Até chegar a webfont licenciada, a chamada usa a própria
     * Archivo no eixo de largura expandida (wdth 125, peso 800) — a família de
     * apoio oficial, desenhada larga e geométrica como a Gendy. Ver app/fonts.ts.
     */
    display: "archivo-expanded-uppercase",
    eyebrow: {
      case: "uppercase",
      tracking: "wide",
      color: "accent",
    },
  },

  /**
   * Métricas de cartaz — calibradas por fonte. NÃO copie de outro projeto.
   *
   * Calibradas para a Archivo (unitsPerEm 1000; hhea asc/desc +0.878 /
   * −0.210, valores da família no Google Fonts):
   *   caixa alta ......... ~0.70em acima da baseline
   *   acento em maiúscula  ~0.93em (Ã, É, Ô — "VERÃO" e "CAIOBÁ" são o teste)
   *   cedilha / Q ........ ~0.20em abaixo da baseline
   *
   * Entrelinha 0.95: a baseline fica a 0.5×0.95 + (0.878 − 0.210)/2 ≈
   * 0.81em do topo da caixa de linha. O acento (~0.93em) estoura ~0.12em,
   * daí `headlineMaskPadTop` 0.16em. Embaixo sobram 0.95 − 0.81 = 0.14em
   * contra ~0.20em da cedilha: `headlineMaskPadBottom` 0.08em. TETO
   * documentado: o reveal translada a linha 115% da própria altura
   * (`revealLines`), e a janela vaza quando padBottom > 0.15 × entrelinha
   * ≈ 0.14em.
   *
   * QUANDO A GENDY CHEGAR: remeça tudo isto no arquivo dela.
   */
  metrics: {
    headlineLeading: "0.95",
    headlineMaskPadTop: "0.16em",
    headlineMaskPadBottom: "0.08em",
    /** A expandida já é larga: um recuo leve fecha a palavra de cartaz. */
    headlineTracking: "-0.01em",
    /** Eyebrow/label: caixa alta pede tracking positivo para respirar. */
    labelTracking: "0.16em",
    /**
     * Cantos. O manual não tem quina viva: o sol tem "pontas suavizadas"
     * (02.2), e as composições digitais (05.5) usam cartões de canto
     * discreto. Dois degraus —
     *   control (10px) .. botão, campo, chip;
     *   card (18px) ..... cartão, foto emoldurada, formulário.
     */
    radiusControl: "0.625rem",
    radiusCard: "1.125rem",
  },
} as const;

/**
 * Tema emitido como CSS. Injetado uma vez no <head> pelo layout raiz.
 *
 * Os nomes têm prefixo `--cv-` de propósito: os tokens do Tailwind
 * (`--color-*`, em globals.css) apontam para estes. Se as duas camadas
 * usassem o mesmo nome, uma sobrescreveria a outra. Aqui só mora a paleta
 * fixa; o que muda por seção (`surface`, `ink`…) é das classes `tone-*`.
 */
export const themeCss = `:root{
  --cv-night:${theme.colors.night};
  --cv-night-deep:${theme.colors.nightDeep};
  --cv-dusk:${theme.colors.dusk};
  --cv-sun:${theme.colors.sun};
  --cv-sand:${theme.colors.sand};
  --cv-lilac:${theme.colors.lilac};
  --cv-danger:${theme.colors.danger};
  --cv-danger-on-dark:${theme.colors.dangerOnDark};
  --cv-headline-leading:${theme.metrics.headlineLeading};
  --cv-headline-mask-pad-top:${theme.metrics.headlineMaskPadTop};
  --cv-headline-mask-pad-bottom:${theme.metrics.headlineMaskPadBottom};
  --cv-headline-tracking:${theme.metrics.headlineTracking};
  --cv-label-tracking:${theme.metrics.labelTracking};
  --cv-radius-control:${theme.metrics.radiusControl};
  --cv-radius-card:${theme.metrics.radiusCard};
}`;
