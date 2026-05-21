"use client";

import { Instagram, Facebook, Linkedin, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site-config";

const navGroups = [
  {
    title: "Serviços",
    items: [
      { label: "Fachadas e Totens", href: "#servicos" },
      { label: "Front Light e Outdoor", href: "#servicos" },
      { label: "Placas de Esquina", href: "#servicos" },
      { label: "Projetos Especiais", href: "#servicos" },
      { label: "Impressão Digital", href: "#servicos" },
    ],
  },
  {
    title: "Empresa",
    items: [
      { label: "Como trabalhamos", href: "#processo" },
      { label: "Projetos entregues", href: "#projetos" },
      { label: "Clientes", href: "#clientes" },
      { label: "Contato", href: "#contato" },
    ],
  },
  {
    title: "Contato direto",
    items: [
      { label: `WhatsApp ${siteConfig.phone.whatsappDisplay}`, href: siteConfig.links.whatsapp(), external: true },
      { label: siteConfig.phone.landline, href: siteConfig.links.phoneCall },
      { label: siteConfig.email, href: siteConfig.links.mailto },
      { label: "Como chegar", href: siteConfig.links.mapsDirections, external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-16 -z-10 select-none text-center font-display text-[20vw] font-bold leading-none tracking-tighter text-white/[0.025]"
      >
        EL MÍDIA
      </div>

      <div className="container relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-white/55">
              Há mais de 15 anos, a EL Mídia é referência em comunicação visual e mídia
              OOH em Gravataí e cidades vizinhas — do projeto à instalação, com garantia
              em todos os serviços.
            </p>
            <div className="mt-6 space-y-3 text-sm text-white/60">
              <a
                href={siteConfig.links.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                <span>{siteConfig.address.full}</span>
              </a>
              <a
                href={siteConfig.links.phoneCall}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                <span>{siteConfig.phone.landline} · {siteConfig.phone.whatsappDisplay}</span>
              </a>
              <a
                href={siteConfig.links.mailto}
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                <span>{siteConfig.email}</span>
              </a>
            </div>
            <div className="mt-6 flex gap-2">
              <SocialBtn href={siteConfig.socials.instagram} icon={<Instagram className="h-4 w-4" />} label="Instagram da EL Mídia" />
              <SocialBtn href={siteConfig.socials.facebook} icon={<Facebook className="h-4 w-4" />} label="Facebook da EL Mídia" />
              <SocialBtn href={siteConfig.socials.linkedin} icon={<Linkedin className="h-4 w-4" />} label="LinkedIn da EL Mídia" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            {navGroups.map((g) => (
              <div key={g.title}>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                  {g.title}
                </div>
                <ul className="mt-5 space-y-3">
                  {g.items.map((it) => (
                    <li key={it.label}>
                      <a
                        href={it.href}
                        target={"external" in it && it.external ? "_blank" : undefined}
                        rel={"external" in it && it.external ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {it.label}
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 pb-10 text-xs text-white/45 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {siteConfig.brand} · Comunicação visual e mídia OOH · CNPJ 14.151.488/0001-62
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="transition-colors hover:text-white">Política de privacidade</a>
            <a href="#contato" className="transition-colors hover:text-white">Atendimento</a>
            <span className="font-mono">{siteConfig.address.city}/{siteConfig.address.region}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialBtn({ icon, label, href }: { icon: React.ReactNode; label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
    >
      {icon}
    </a>
  );
}
