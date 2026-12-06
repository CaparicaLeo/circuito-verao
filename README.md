# Circuito Verão 2027

Site do **Circuito Verão**, da **Thomé & Santos — Eventos Esportivos**: três
corridas de rua de 5 e 10 km no litoral do Paraná (Guaratuba, Caiobá e Praia
de Leste), em janeiro de 2027, dentro do Verão Maior Paraná.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 e GSAP.

## Rodar

```bash
npm install
npm run dev     # http://localhost:3000
```

## Verificar antes de entregar

```bash
npx tsc --noEmit && npm run lint && npm run build
```

## Rotas

| Rota | O que é |
| --- | --- |
| `/` | Home do circuito |
| `/etapas/[slug]` | Guaratuba, Caiobá, Praia de Leste (geradas de `data/event.ts`) |
| `/marcas` | Deck comercial em página + contato (→ CRM, oportunidades) |
| `/lista-de-espera` | Lista de espera (`?etapa=slug` pré-marca a etapa) |
| `/regulamento` | Regulamento vivo do Google Docs (vazio até publicar) |
| `/politica-de-privacidade` | LGPD |

## Estrutura

```
app/theme.ts        # ÚNICA fonte dos hexes (manual de marca) + métricas de cartaz
app/fonts.ts        # Archivo (Gendy pendente)
data/event.ts       # TODO o conteúdo + lista de PENDÊNCIAS no topo
data/marcas.ts      # conteúdo de /marcas
components/
  sections/  etapa/  marcas/   # seções por página
  blocks/                      # EtapaCard, StatGrid, Timeline, IconGrid, formulário…
  ui/                          # primitivas
  analytics/                   # GA4, Clarity, Pixel — só com consentimento
```

Variáveis de ambiente: ver `.env.example`.

## Pendências (ver `data/event.ts`)

1. Webfont da **Gendy** (o kit só trouxe a Archivo).
2. **Data de cada etapa** (deck: 10/17/24 jan, ordem a definir; save the date: 24/01).
3. Link de inscrição de cada etapa.
4. Local de largada e horário.
5. Preço e lotes.
6. Regulamento.
7. Domínio de produção (hoje: circuito-verao.vercel.app).
8. Licença da foto de Praia de Leste (tem marca d'água de terceiro).
9. Arte oficial de compartilhamento (a atual foi montada a partir do hero).
