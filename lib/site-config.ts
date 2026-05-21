/**
 * Centralised company data. Edit values here once — they propagate through SEO,
 * structured data, navigation, contact widgets and footer.
 */

export const siteConfig = {
  brand: "EL Mídia",
  tagline: "Comunicação visual que domina olhares",
  founded: 2010,
  yearsInMarket: () => new Date().getFullYear() - 2010,

  url: "https://elmidia.com",

  description:
    "Há mais de 15 anos, a EL Mídia é referência em comunicação visual e mídia OOH em Gravataí e região — fachadas em ACM, front light, outdoor, placas de esquina e impressão digital de alto impacto.",

  shortDescription:
    "Líder em comunicação visual em Gravataí há 15+ anos. Fachadas em ACM, front light, outdoor e mídia OOH de alto impacto, com sede e fábrica próprias.",

  phone: {
    whatsappE164: "555195453200", // E.164 for wa.me / JSON-LD
    whatsappDisplay: "(51) 99545-3200",
    landline: "(51) 3421-3608",
    landlineE164: "+555134213608",
  },

  email: "supervisao@elmidia.com",

  hours: "08h às 18h · Segunda a Sexta",

  address: {
    street: "R. Flávio Barros, 174",
    city: "Gravataí",
    region: "RS",
    regionFull: "Rio Grande do Sul",
    country: "BR",
    postal: "94010-340",
    full: "R. Flávio Barros, 174 — Gravataí, RS",
  },

  serviceArea: {
    primary: "Gravataí e Região Metropolitana de Porto Alegre",
    cities: [
      "Gravataí",
      "Cachoeirinha",
      "Alvorada",
      "Glorinha",
      "Viamão",
      "Porto Alegre",
      "Canoas",
      "Sapucaia do Sul",
      "Esteio",
      "São Leopoldo",
    ],
  },

  socials: {
    instagram: "https://www.instagram.com/elmidia",
    facebook: "https://www.facebook.com/elmidia",
    linkedin: "https://www.linkedin.com/company/elmidia",
  },

  // Pre-built deep links
  links: {
    whatsapp: (msg = "Olá, vim através do site EL Mídia!") =>
      `https://api.whatsapp.com/send?phone=555195453200&text=${encodeURIComponent(msg)}`,
    phoneCall: "tel:+555134213608",
    mailto: "mailto:supervisao@elmidia.com?subject=Briefing%20EL%20M%C3%ADdia",
    mapsDirections:
      "https://www.google.com/maps/search/?api=1&query=R.+Flávio+Barros,+174,+Gravataí+-+RS",
  },
} as const;

export type SiteConfig = typeof siteConfig;
