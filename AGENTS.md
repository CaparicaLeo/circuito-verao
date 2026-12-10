<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Circuito Verão 2027 — regras do projeto

Site do circuito da Thome & Santos (assim, sem acento) no litoral do Paraná.
A edição 2027 tem **uma etapa**: 01 Caiobá (Matinhos), domingo 24/01/2027,
largadas a partir das 06:30, 5 km (corrida e caminhada) e 10 km, dentro do
Verão Maior. Inscrições no Ticket Sports; não há lista de espera. As outras
cidades aparecem na faixa amarela do hero e na página /2028 (quatro etapas
em 2028, slides 16 a 18 da apresentação; ordem das cidades a definir, então
data nenhuma é atribuída a cidade).
O motor veio da Corrida Verde; daqui em diante os projetos evoluem separados.

Fontes do conteúdo, em `../design-circuito-verao/`: o Manual de Marca 2027
(Davis von Randow), o deck comercial e o save the date. A fonte que vale para
2027 é a apresentação "CIRCUITO VERÃO CAIOBA+thome" (dez/2026) e o regulamento
no Google Docs (ver `regulamento` em `data/event.ts`).

## Idioma e estilo

- Copy, comentários e commits em **português do Brasil**; identificadores em inglês.
- Comentário explica **o porquê**. Preserve as medições comentadas ao mover código.
- Commits em Conventional Commits (`feat(etapas): …`).

## Onde mexer

| Quero mudar | Arquivo |
| --- | --- |
| Texto, número, link, foto, FAQ | `data/event.ts` |
| Data, local, link de venda de uma etapa | `data/event.ts` → `etapas` |
| Página /marcas | `data/marcas.ts` |
| Cor, métrica de cartaz | `app/theme.ts` |
| Família tipográfica (Gendy) | `app/fonts.ts` (e **remeça** `theme.metrics`) |
| Ordem das seções | `app/(site)/page.tsx`, `app/(site)/etapas/[slug]/page.tsx` |
| Contato | `data/event.ts` → `contact`; envio em `app/api/oportunidades/route.ts` (CRM) |
| Regulamento | `data/event.ts` → `regulamento` (Google Docs); leitura em `lib/regulamento.ts` |
| Medição / cookies | `components/analytics/`, `lib/consent.ts`, envs `NEXT_PUBLIC_*` |

## Regras que não se quebram

1. **Honestidade de dado.** O que a organização não confirmou fica `null` e cai
   no estado vazio ("data a definir", "local a confirmar"). Hoje faltam o
   endereço da arena e a entrega de kits (o regulamento diz "a definir").
   Pendências no topo de `data/event.ts`.
2. **Nenhum hex de marca fora de `app/theme.ts`** (custom properties `--cv-*`).
   Exceção: SVGs/PNGs da marca em `public/images/` e `app/icon.svg`.
3. **Regras do manual:** roxo domina (60/30/10); **nunca amarelo sobre claro
   nem branco sobre amarelo**. No claro, destaque de texto é `text-accent-ink`
   (vira o roxo crepúsculo). Display em peso único, sem negrito sintético.
4. **Copy não mora no JSX.** Headline é `HeadlineLine[]`; cada linha precisa
   caber numa linha real no teto do clamp (o reveal é por linha).
5. **Cor vem do tom da seção** (`night`, `sand`, `lilac`, `sun`; `tone-deep`
   no header/rodapé). Componentes só usam tokens de tom. Duas seções vizinhas
   no mesmo tom leem como uma — alterne.
6. **Um `data-*` de reveal por dono** (ex.: `data-stat`, `data-card`).
7. **Grade sem célula pendurada:** `IconGridBlock` é 3 colunas — 6 itens.
8. **CTA de inscrição:** vai para o Ticket Sports (`registrationCta` e
   `registrationUrl` da etapa). Etapa sem link de venda leva ao /contato.

## Antes de entregar

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Depois, uma passada no navegador na home, numa etapa e em /marcas, em 320px e
1440px: o build passa com título estourando a coluna.
