const LOCALE = "pt-BR";
/** O evento é no Paraná; a data não pode variar com o fuso de quem acessa. */
const TIME_ZONE = "America/Sao_Paulo";

/** Formata números no padrão brasileiro (10.000, 43,5). */
export function formatNumber(value: number, decimals = 0) {
  return value.toLocaleString(LOCALE, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * "2027-01-24" sozinho seria lido como meia-noite UTC — 21h do dia 23 no
 * Paraná. Data sem hora é um dia do calendário daqui: ancorar ao meio-dia de
 * Brasília mantém o dia certo em qualquer fuso de quem formata.
 */
function toDate(iso: string) {
  return new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T12:00:00-03:00` : iso);
}

/**
 * Data por extenso.
 *
 * Aceita ISO com hora ou só o dia ("2027-01-24", ver `toDate`).
 */
export function formatEventDate(iso: string) {
  return new Intl.DateTimeFormat(LOCALE, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(toDate(iso));
}

/** Data curta (01/11/2026) — eyebrow do hero, rodapé e faixas. */
export function formatEventDateShort(iso: string) {
  return new Intl.DateTimeFormat(LOCALE, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(toDate(iso));
}
