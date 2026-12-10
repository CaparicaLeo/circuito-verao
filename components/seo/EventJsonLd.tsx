import { etapas, event, faq, seoDescription, siteUrl } from "@/data/event";
import type { Etapa } from "@/data/types";

/**
 * Dados estruturados (schema.org).
 *
 * O circuito é uma `EventSeries`; cada etapa é um `SportsEvent` próprio
 * (`subEvent`): cada etapa é um evento independente, com cidade e data
 * próprias. Em 2027 a série tem uma etapa só, Caiobá.
 *
 * `startDate` só sai quando a etapa tem data confirmada (só o dia, enquanto
 * o horário não for confirmado — schema.org aceita Date sem hora):
 * schema.org não aceita "janeiro de 2027" como Date, e um palpite marcaria a
 * data errada para o buscador. Sem `offers` pelo mesmo motivo: exige preço.
 */
function etapaJsonLd(etapa: Etapa) {
  return {
    "@type": "SportsEvent",
    name: `${event.shortName} · Etapa ${etapa.name}`,
    description: `${etapa.tagline} Corridas de ${etapa.distances.join(" e ")}.`,
    url: `${siteUrl}/etapas/${etapa.slug}`,
    image: [`${siteUrl}${etapa.media.src}`],
    sport: "Corrida de rua",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    ...(etapa.date ? { startDate: etapa.date } : {}),
    location: {
      "@type": "Place",
      name: etapa.venue ?? etapa.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: etapa.city,
        addressRegion: event.state,
        addressCountry: "BR",
      },
    },
    organizer: {
      "@type": "Organization",
      name: event.organizer.name,
      url: event.organizer.url,
    },
  };
}

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escapar "<" impede que um texto com "</script>" encerre a tag.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Home: a série com a(s) etapa(s). */
export function EventJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "EventSeries",
        name: event.name,
        description: seoDescription,
        url: siteUrl,
        image: [`${siteUrl}${event.hero.src}`],
        organizer: {
          "@type": "Organization",
          name: event.organizer.name,
          url: event.organizer.url,
          sameAs: [event.organizer.instagram],
        },
        subEvent: etapas.map(etapaJsonLd),
      }}
    />
  );
}

/** Página da etapa: só ela, com o circuito como `superEvent`. */
export function EtapaJsonLd({ etapa }: { etapa: Etapa }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        ...etapaJsonLd(etapa),
        superEvent: { "@type": "EventSeries", name: event.name, url: siteUrl },
      }}
    />
  );
}

/** FAQ como `FAQPage`: a mesma fonte do acordeão visível. */
export function FaqJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }}
    />
  );
}
