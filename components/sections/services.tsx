import {
  Building2,
  Lightbulb,
  Square,
  Printer,
  Hammer,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Building2,
    title: "Fachadas em ACM & Totens",
    desc: "Projeto, fabricação e instalação de fachadas em ACM, totens iluminados e identidade visual do ponto comercial.",
    tag: "Carro-chefe",
  },
  {
    icon: Lightbulb,
    title: "Front Light & Outdoor",
    desc: "Mídia OOH iluminada para alta visibilidade dia e noite. Estrutura segura, iluminação dimerizável e tráfego garantido.",
  },
  {
    icon: Square,
    title: "Placas de Esquina",
    desc: "Mídia urbana em pontos de alto fluxo de Gravataí e região. Sua marca onde a cidade circula todos os dias.",
  },
  {
    icon: Sparkles,
    title: "Projetos Especiais & Internos",
    desc: "Sinalização interna, ambientação corporativa, recepções, wayfinding e peças sob medida chave-na-mão.",
  },
  {
    icon: Printer,
    title: "Impressão Digital",
    desc: "Adesivos, banners, lonas, backlights e impressões de grande formato com alta resolução e acabamento profissional.",
  },
  {
    icon: Hammer,
    title: "Letras Caixa & LED",
    desc: "Letras caixa em PVC, acrílico, ACM e iluminação LED. Engenharia visual milimétrica para sua marca brilhar 24h.",
  },
];

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="relative isolate scroll-mt-24 py-28 sm:py-36"
    >
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Serviços"
            title={
              <span id="servicos-title">
                Da ideia ao pixel físico — <span className="text-gradient">tudo num lugar só.</span>
              </span>
            }
            description="Equipe interna de projeto, fábrica e instalação em Gravataí. Uma única empresa responsável pela sua marca, do desenho até o último parafuso."
            tone="brand"
          />
          <Reveal delay={150}>
            <a
              href={siteConfig.links.whatsapp("Olá EL Mídia, quero conhecer os serviços e pedir um orçamento.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/80 backdrop-blur transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              Pedir orçamento agora
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
            </a>
          </Reveal>
        </div>

        {/* Grid 3x2 simétrico — CSS reveal (no framer) */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  desc,
  tag,
  index,
}: {
  icon: typeof Building2;
  title: string;
  desc: string;
  tag?: string;
  index: number;
}) {
  const accent =
    index % 2 === 0
      ? "from-brand-500/40 to-brand-700/0"
      : "from-bolt-400/40 to-bolt-700/0";

  return (
    <Reveal
      as="article"
      delay={index * 60}
      className="contain-card group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_30px_80px_-30px_rgba(221,40,49,0.45)]"
    >
      {/* Soft accent glow */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100",
          accent
        )}
      />

      {tag && (
        <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-brand-500/40 bg-brand-500/15 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-brand-300">
          <span className="h-1 w-1 rounded-full bg-brand-400 shadow-[0_0_6px_rgba(221,40,49,0.9)]" />
          {tag}
        </span>
      )}

      <div className="relative flex h-full flex-col">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] text-white">
          <Icon className="h-5 w-5" aria-hidden />
        </div>
        <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white">
          {title}
        </h3>
        <p className="mt-3 flex-grow text-[15px] leading-relaxed text-white/55">{desc}</p>
        <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors group-hover:text-white">
          <span className="font-mono text-[10px] uppercase tracking-widest">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-px w-6 bg-white/15 transition-all group-hover:w-10 group-hover:bg-brand-500/60" />
          <span>Falar com especialista</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </div>
      </div>
    </Reveal>
  );
}
