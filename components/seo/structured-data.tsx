import { siteConfig } from "@/lib/site-config";

// Real reviews from Google (mirror of components/sections/clients.tsx) — kept in sync manually.
const googleReviews = [
  {
    author: "Souzacars Fagner",
    date: "2023-01-01",
    rating: 5,
    text:
      "Empresa com atendimento rápido, serviço de qualidade e muita agilidade no seu processo de instalação e com preço justo! Indico sempre!",
  },
  {
    author: "Marcelo Garcez Sociedade de Advocacia",
    date: "2022-01-01",
    rating: 5,
    text:
      "Empresa idônea, cumpre prazos de entrega. Excelente qualidade, ótimo custo benefício. Recomendo!",
  },
  {
    author: "Juliano Martins Vieira",
    date: "2018-01-01",
    rating: 5,
    text: "Ótimo atendimento e os produtos de ótima qualidade.",
  },
];

const faqItems = [
  {
    q: "Em quais cidades a EL Mídia atende?",
    a: "A EL Mídia atende toda a região metropolitana de Porto Alegre, com cobertura em Gravataí (sede), Cachoeirinha, Alvorada, Glorinha, Viamão, Porto Alegre, Canoas, Sapucaia do Sul, Esteio e São Leopoldo.",
  },
  {
    q: "Quais serviços de comunicação visual a EL Mídia oferece?",
    a: "Fachadas em ACM, totens, front light, outdoors, placas de esquina, projetos especiais e internos, sinalização, letras caixa, iluminação LED e impressão digital de grande formato. Todos os serviços com garantia e norma técnica.",
  },
  {
    q: "Quanto tempo de mercado tem a EL Mídia?",
    a: "Mais de 15 anos. A empresa foi fundada em 2010 em Gravataí, RS, e hoje é referência regional em comunicação visual e mídia OOH.",
  },
  {
    q: "Como solicito um orçamento?",
    a: "O canal mais rápido é o WhatsApp (51) 99545-3200. Também atendemos pelo telefone fixo (51) 3421-3608 e e-mail supervisao@elmidia.com. Em até 24h úteis um especialista responde com proposta inicial. A visita técnica é gratuita.",
  },
  {
    q: "A EL Mídia faz instalação ou só fabrica?",
    a: "Atendemos do projeto à instalação, em fábrica própria em Gravataí. Equipe com certificações NR10, NR35 e CREA, equipamentos de altura próprios e logística para toda a região metropolitana.",
  },
  {
    q: "Existe garantia nos serviços?",
    a: "Sim. Todos os projetos têm garantia escrita por contrato e plano de manutenção opcional para módulos LED, iluminação e estruturas.",
  },
];

/**
 * Schema.org structured data — LocalBusiness, Organization, WebSite, BreadcrumbList, FAQPage.
 * One @graph keeps everything in a single, valid JSON-LD blob.
 */
export function StructuredData() {
  const ratingValue = (
    googleReviews.reduce((s, r) => s + r.rating, 0) / googleReviews.length
  ).toFixed(1);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${siteConfig.url}#localbusiness`,
        name: siteConfig.brand,
        alternateName: "EL Mídia Comunicação Visual",
        description: siteConfig.description,
        url: siteConfig.url,
        logo: `${siteConfig.url}/og.png`,
        image: `${siteConfig.url}/og.png`,
        telephone: siteConfig.phone.landlineE164,
        email: siteConfig.email,
        priceRange: "$$",
        foundingDate: "2010",
        slogan: siteConfig.tagline,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.region,
          postalCode: siteConfig.address.postal,
          addressCountry: siteConfig.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -29.9438,
          longitude: -50.9919,
        },
        areaServed: siteConfig.serviceArea.cities.map((c) => ({
          "@type": "City",
          name: c,
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
        ],
        sameAs: [
          siteConfig.socials.instagram,
          siteConfig.socials.facebook,
          siteConfig.socials.linkedin,
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Serviços de comunicação visual",
          itemListElement: [
            "Fachadas em ACM e Totens",
            "Front Light e Outdoor",
            "Placas de Esquina",
            "Projetos Especiais e Internos",
            "Impressão Digital",
            "Letras Caixa e LED",
          ].map((service, i) => ({
            "@type": "Offer",
            position: i + 1,
            itemOffered: { "@type": "Service", name: service },
          })),
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue,
          bestRating: 5,
          worstRating: 1,
          reviewCount: googleReviews.length,
        },
        review: googleReviews.map((r) => ({
          "@type": "Review",
          author: { "@type": "Person", name: r.author },
          datePublished: r.date,
          reviewRating: {
            "@type": "Rating",
            ratingValue: r.rating,
            bestRating: 5,
            worstRating: 1,
          },
          reviewBody: r.text,
        })),
      },
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}#organization`,
        name: siteConfig.brand,
        url: siteConfig.url,
        logo: `${siteConfig.url}/og.png`,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.phone.landlineE164,
            contactType: "customer service",
            areaServed: "BR",
            availableLanguage: ["Portuguese"],
            email: siteConfig.email,
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}#website`,
        url: siteConfig.url,
        name: siteConfig.brand,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}#organization` },
        inLanguage: "pt-BR",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Serviços",
            item: `${siteConfig.url}/#servicos`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Projetos",
            item: `${siteConfig.url}/#projetos`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Contato",
            item: `${siteConfig.url}/#contato`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}#faq`,
        mainEntity: faqItems.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// Re-export the questions so the page can render them visibly (must match JSON-LD)
export { faqItems };
