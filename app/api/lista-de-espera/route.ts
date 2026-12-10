import { etapas } from "@/data/event";

/**
 * Recebe o cadastro da lista de espera e grava no CRM da Thomé & Santos, na
 * lista do evento do circuito (`POST /api/events/{id}/lista-de-espera`).
 *
 * O circuito tem UM evento no CRM (`CRM_EVENT_ID`, o UUID no fim do endereço
 * da ficha). A API do CRM não tem campo de etapa, então a etapa vai no campo
 * `distance`, antes da distância: "Caiobá · 10 km". Em 2027 só existe Caiobá;
 * quando o circuito tiver mais etapas, as escolhidas entram separadas por
 * vírgula. É o que aparece na lista e na exportação, e dá
 * para filtrar por texto. Se um dia cada etapa ganhar o seu evento no CRM, a
 * troca é aqui.
 *
 * Passar por aqui em vez de postar direto do navegador tira o token do CRM do
 * bundle e dispensa CORS. A validação repete a do formulário: o navegador é
 * conveniência, não garantia.
 *
 * Sem `CRM_API_URL`, `CRM_API_TOKEN` ou `CRM_EVENT_ID` a rota responde 503 e o
 * formulário mostra o erro de envio — preview e dev não gravam lead de teste
 * na lista de produção sem querer.
 */
const TEXT_FIELDS = [
  "nome",
  "email",
  "whatsapp",
  "cidade",
  "distancia",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "primeira_origem",
  "referrer",
  "dispositivo",
  "criado_em",
] as const;

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const crmUrl = process.env.CRM_API_URL?.replace(/\/+$/, "");
  const crmToken = process.env.CRM_API_TOKEN;
  const eventId = process.env.CRM_EVENT_ID?.trim();
  if (!crmUrl || !crmToken || !eventId) return Response.json({ ok: false }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Campo-isca preenchido: responde sucesso para o robô não tentar de novo,
  // e não grava nada.
  if (str(body.empresa)) return Response.json({ ok: true });

  const data = Object.fromEntries(TEXT_FIELDS.map((k) => [k, str(body[k])]));
  const acceptsPartners = body.aceite_parceiros === true;
  const known = new Set(etapas.map((e) => e.slug));
  const chosen = Array.isArray(body.etapas)
    ? [...new Set(body.etapas.filter((v): v is string => typeof v === "string" && known.has(v)))]
    : [];
  const valid =
    data.nome.split(/\s+/).length >= 2 &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email) &&
    [10, 11].includes(data.whatsapp.replace(/\D/g, "").length) &&
    data.cidade.length >= 2 &&
    data.distancia.length > 0 &&
    chosen.length > 0 &&
    body.aceite_aviso === true;
  if (!valid) return Response.json({ ok: false }, { status: 422 });
  // Na ordem do circuito (01, 02…), não na ordem em que foram marcadas.
  const etapasLabel = etapas
    .filter((e) => chosen.includes(e.slug))
    .map((e) => e.name)
    .join(", ");
  const distanceField = `${etapasLabel} · ${data.distancia}`.slice(0, 120);

  try {
    // Os nomes de campo são os da API do CRM (StoreWaitlistEntryRequest).
    const resp = await fetch(`${crmUrl}/api/events/${encodeURIComponent(eventId)}/lista-de-espera`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${crmToken}`,
      },
      body: JSON.stringify({
        name: data.nome,
        email: data.email.toLowerCase(),
        phone: data.whatsapp,
        city: data.cidade,
        distance: distanceField,
        accepts_notice: true,
        accepts_partners: acceptsPartners,
        utm_source: data.utm_source,
        utm_medium: data.utm_medium,
        utm_campaign: data.utm_campaign,
        utm_content: data.utm_content,
        utm_term: data.utm_term,
        first_origin: data.primeira_origem,
        referrer: data.referrer,
        device: data.dispositivo,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!resp.ok) {
      // O visitante vê só o erro genérico; o motivo (404 evento, 401 token,
      // 429 limite, 422 campo) fica no log da Vercel para quem for consertar.
      console.error(
        `[lista-de-espera] CRM respondeu ${resp.status}:`,
        (await resp.text().catch(() => "")).slice(0, 300),
      );
      // Só o código vai para o navegador — basta para quem abre a aba Rede
      // saber de que lado consertar, e não diz nada sobre a lista.
      return Response.json({ ok: false, crm: resp.status }, { status: 502 });
    }
  } catch (error) {
    console.error("[lista-de-espera] CRM inalcançável:", error);
    return Response.json({ ok: false, crm: "inalcançável" }, { status: 502 });
  }

  // Cópia para a planilha do n8n, quando configurada. Falha aqui não desfaz
  // o cadastro que o CRM já aceitou.
  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (webhook) {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prova: "circuito-verao",
        etapas: chosen,
        ...data,
        email: data.email.toLowerCase(),
        aceite_aviso: true,
        aceite_parceiros: acceptsPartners,
      }),
      signal: AbortSignal.timeout(5_000),
    }).catch(() => {});
  }

  return Response.json({ ok: true });
}
