import { ArrowUpRight, MessageCircle, Mail, Phone, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/ui/reveal";

export function CTA() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative isolate scroll-mt-24 py-28 sm:py-36"
    >
      <div className="container">
        <Reveal className="relative overflow-hidden rounded-[40px] border border-white/10 bg-ink-900/85 p-10 sm:p-16 lg:p-20">
          <div className="absolute inset-0 bg-grid opacity-[0.18] mask-radial-fade" />
          {/* Static conic glow — no infinite rotation (was ~50s/turn, paints every frame) */}
          <div className="absolute inset-0 glow-conic opacity-50" />
          <div
            aria-hidden
            className="absolute -bottom-40 left-1/2 h-80 w-[120%] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(circle, rgba(37,99,235,0.45), transparent 60%)",
              filter: "blur(60px)",
            }}
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white/70 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                Atendimento aberto · {siteConfig.hours}
              </div>
              <h2
                id="contato-title"
                className="mt-6 font-display text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                Pronto para virar <span className="text-gradient">a marca mais vista de Gravataí?</span>
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/65 sm:text-lg">
                Em até <strong className="text-white">24h úteis</strong> um especialista
                responde com orçamento inicial e proposta visual. Visita técnica gratuita
                em Gravataí e região — sem intermediários, sem enrolação.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={siteConfig.links.whatsapp("Olá EL Mídia, quero meu orçamento de fachada / comunicação visual.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Falar agora via WhatsApp"
                  className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-500 px-8 text-sm font-semibold text-white shadow-[0_18px_60px_-12px_rgba(221,40,49,0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-[0_22px_60px_-12px_rgba(221,40,49,0.9)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Falar no WhatsApp agora
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
                </a>
                <a
                  href={siteConfig.links.phoneCall}
                  aria-label="Ligar para EL Mídia"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-7 text-sm font-medium text-white backdrop-blur transition-all hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  Ligar: {siteConfig.phone.landline}
                </a>
              </div>

              <p className="mt-6 text-xs text-white/45">
                Visita técnica gratuita em Gravataí, Cachoeirinha, Alvorada e Glorinha.
              </p>
            </div>

            <div className="grid gap-3">
              <ContactCard
                href={siteConfig.links.whatsapp()}
                icon={<MessageCircle className="h-4 w-4" />}
                label="WhatsApp comercial"
                value={siteConfig.phone.whatsappDisplay}
                tone="brand"
                external
              />
              <ContactCard
                href={siteConfig.links.mailto}
                icon={<Mail className="h-4 w-4" />}
                label="E-mail"
                value={siteConfig.email}
                tone="bolt"
              />
              <ContactCard
                href={siteConfig.links.mapsDirections}
                icon={<MapPin className="h-4 w-4" />}
                label="Sede própria"
                value={siteConfig.address.full}
                tone="brand"
                external
              />
              <ContactCard
                icon={<Clock className="h-4 w-4" />}
                label="Horário"
                value={siteConfig.hours}
                tone="bolt"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  tone,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: "brand" | "bolt";
  href?: string;
  external?: boolean;
}) {
  const toneClass = {
    brand: "from-brand-500/40 to-brand-700/10",
    bolt: "from-bolt-500/40 to-bolt-700/10",
  }[tone];

  const inner = (
    <>
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br ${toneClass} text-white`}
      >
        {icon}
      </div>
      <div className="leading-tight">
        <div className="font-mono text-[10px] uppercase tracking-widest text-white/45">
          {label}
        </div>
        <div className="text-base font-medium text-white">{value}</div>
      </div>
    </>
  );

  const className =
    "group flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-900/70 p-5 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-white/20";

  if (href) {
    return (
      <a
        href={href}
        className={className}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  return <div className={className}>{inner}</div>;
}
