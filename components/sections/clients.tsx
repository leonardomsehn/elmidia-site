import { Quote, Star, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ClientMarquee } from "./client-marquee";

/**
 * Real Google reviews — texts and authors verbatim from
 * https://www.google.com/search?q=el+m%C3%ADdia
 * (place_id 0x9519735d8a116397:0x418a4ee5217e51ac)
 */
const reviews = [
  {
    author: "Souzacars Fagner",
    badge: "Guia local · 59 críticas · 240 fotos",
    date: "há 3 anos",
    rating: 5,
    quote:
      "Empresa com atendimento rápido, serviço de qualidade e muita agilidade no seu processo de instalação e com preço justo! Indico sempre!",
  },
  {
    author: "Marcelo Garcez Sociedade de Advocacia",
    badge: "11 críticas · 7 fotos",
    date: "há 4 anos",
    rating: 5,
    quote:
      "Empresa idônea, cumpre prazos de entrega. Excelente qualidade, ótimo custo benefício. Recomendo!",
  },
  {
    author: "Juliano Martins Vieira",
    badge: "Guia local · 23 críticas · 137 fotos",
    date: "Editado há 8 anos",
    rating: 5,
    quote: "Ótimo atendimento e os produtos de ótima qualidade.",
  },
];

// Link público pra página da empresa no Google (Place ID)
const GOOGLE_PROFILE_URL =
  "https://www.google.com/search?q=el+m%C3%ADdia&kgmid=/g/11gddyc55v";

export function Clients() {
  return (
    <section
      id="clientes"
      aria-labelledby="clientes-title"
      className="relative isolate scroll-mt-24 py-28 sm:py-36"
    >
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Clientes"
          tone="brand"
          title={
            <span id="clientes-title">
              A escolha das marcas que <span className="text-gradient">não admitem ser invisíveis.</span>
            </span>
          }
          description="Do varejo de bairro à indústria regional — mais de 500 marcas atendidas em Gravataí, Cachoeirinha, Alvorada, Glorinha e cidades vizinhas."
          className="mx-auto"
        />

        {/* Real partner logos — full-bleed moving belt (two lanes) */}
        <ClientMarquee />

        {/* Real Google reviews */}
        <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              key={r.author}
              as="figure"
              delay={i * 80}
              className="contain-card relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/70 p-7"
            >
              {/* Top row: Google G + 5 stars */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2">
                  <GoogleG className="h-4 w-4" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                    Avaliação Google
                  </span>
                </div>
                <Stars rating={r.rating} />
              </div>

              <Quote className="mt-5 h-6 w-6 text-brand-500/70" aria-hidden />
              <blockquote className="mt-3 flex-grow text-[15px] leading-relaxed text-white/85">
                “{r.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-bolt-500 font-display text-sm font-semibold text-white">
                  {initials(r.author)}
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-medium text-white">{r.author}</div>
                  <div className="text-xs text-white/45">
                    {r.badge} · {r.date}
                  </div>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>

        {/* "Ver todas no Google" footer link */}
        <div className="mt-8 text-center">
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/70 backdrop-blur transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            <GoogleG className="h-4 w-4" />
            Ver todas as avaliações no Google
            <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`Nota ${rating} de 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < Math.round(rating)
              ? "h-3.5 w-3.5 fill-amber-400 text-amber-400"
              : "h-3.5 w-3.5 fill-white/10 text-white/10"
          }
          aria-hidden
        />
      ))}
    </div>
  );
}

function GoogleG({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
