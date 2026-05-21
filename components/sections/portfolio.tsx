import { ArrowUpRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type Project = {
  id: string;
  name: string;
  category: string;
  location: string;
  year: string;
  span?: string;
  visual: React.ReactNode;
};

const projects: Project[] = [
  {
    id: "01",
    name: "Fachada em ACM com letras caixa LED",
    category: "Fachadas e Totens",
    location: "Gravataí, RS",
    year: "2025",
    span: "lg:col-span-2 lg:row-span-2",
    visual: <FacadeVisual />,
  },
  {
    id: "02",
    name: "Front light avenida principal",
    category: "Front Light e Outdoor",
    location: "Gravataí, RS",
    year: "2025",
    visual: <PanelVisual />,
  },
  {
    id: "03",
    name: "Sinalização interna corporativa",
    category: "Projetos Especiais e Internos",
    location: "Cachoeirinha, RS",
    year: "2024",
    visual: <WayfindingVisual />,
  },
  {
    id: "04",
    name: "Letras caixa premium retail",
    category: "Fachadas e Totens",
    location: "Alvorada, RS",
    year: "2025",
    span: "lg:col-span-2",
    visual: <LetterVisual />,
  },
  {
    id: "05",
    name: "Placas de esquina rede regional",
    category: "Mídia urbana · Placas",
    location: "Gravataí e região",
    year: "2024",
    visual: <FleetVisual />,
  },
];

export function Portfolio() {
  return (
    <section
      id="projetos"
      className="relative isolate scroll-mt-24 py-28 sm:py-36"
    >
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Projetos entregues"
            tone="brand"
            title={
              <>
                Marcas que viraram <span className="text-gradient">paisagem de Gravataí.</span>
              </>
            }
            description="Uma seleção do que entregamos em Gravataí e cidades vizinhas — fachadas, front lights, placas e ambientações que ainda estão lá, brilhando todo dia."
          />
          <a
            href="#contato"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/80 backdrop-blur transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            Quero um projeto assim
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[260px]">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal
      as="article"
      delay={index * 60}
      className={cn(
        "contain-card group relative isolate overflow-hidden rounded-3xl border border-white/10 bg-ink-900",
        project.span
      )}
    >
      {/* Visual layer */}
      <div className="absolute inset-0 z-0 transition-transform [transition-duration:1200ms] group-hover:scale-105">
        {project.visual}
      </div>

      {/* Darkening gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />

      {/* Hover overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-bolt-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Corner ID */}
      <div className="absolute right-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/70 backdrop-blur">
        <span className="h-1 w-1 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(221,40,49,0.9)]" />
        {project.id} · {project.year}
      </div>

      {/* Bottom content */}
      <div className="relative z-20 flex h-full flex-col justify-end p-6 sm:p-7">
        <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
          {project.category}
        </div>
        <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
          {project.name}
        </h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs text-white/55">
            <MapPin className="h-3 w-3" />
            {project.location}
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all group-hover:bg-white group-hover:text-ink-950">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Reveal>
  );
}

/* ------------------ Decorative SVG visuals (no external images needed) ------------------ */

function FacadeVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0e2a_0%,#040712_60%,#000000_100%)]" />
      {/* Skyline */}
      <svg viewBox="0 0 800 600" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="b1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#04040a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="b2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#dd2831" />
            <stop offset="60%" stopColor="#dd2831" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {/* Buildings */}
        <g fill="url(#b1)">
          <rect x="40" y="280" width="80" height="320" />
          <rect x="130" y="220" width="100" height="380" />
          <rect x="240" y="320" width="60" height="280" />
          <rect x="310" y="170" width="140" height="430" />
          <rect x="460" y="260" width="80" height="340" />
          <rect x="550" y="200" width="120" height="400" />
          <rect x="680" y="290" width="80" height="310" />
        </g>
        {/* Windows lighting up */}
        {Array.from({ length: 100 }).map((_, i) => {
          const x = 50 + (i % 25) * 28;
          const y = 240 + Math.floor(i / 25) * 60;
          const op = (i * 13) % 7 < 3 ? 0.9 : 0.25;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width="6"
              height="10"
              fill="#dd2831"
              opacity={op}
            />
          );
        })}
        {/* Main billboard on top of central building */}
        <g>
          <rect x="320" y="190" width="120" height="60" fill="#0a0a14" stroke="url(#b2)" strokeWidth="2" rx="4" />
          <text
            x="380"
            y="225"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
            fontSize="14"
            fontWeight="700"
            fill="url(#b2)"
            letterSpacing="2"
          >
            EL MÍDIA
          </text>
        </g>
        {/* Glow */}
        <circle cx="380" cy="220" r="120" fill="#2563eb" opacity="0.18" />
      </svg>
      <div className="absolute inset-0 led-pattern opacity-20" />
    </div>
  );
}

function PanelVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1a1d4f,#04040a_70%)]" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="p1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#dd2831" />
          </linearGradient>
        </defs>
        {/* Panel */}
        <rect x="80" y="120" width="240" height="140" rx="8" fill="url(#p1)" opacity="0.85" />
        <rect x="80" y="120" width="240" height="140" rx="8" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
        {/* Pixels — opacity is deterministic so SSR matches client */}
        {Array.from({ length: 60 }).map((_, i) => (
          <circle
            key={i}
            cx={92 + (i % 12) * 19}
            cy={132 + Math.floor(i / 12) * 24}
            r="1.5"
            fill="white"
            opacity={((i * 37) % 10) > 6 ? 0.9 : 0.3}
          />
        ))}
        {/* Pole */}
        <rect x="195" y="260" width="10" height="100" fill="#333" />
        <rect x="170" y="358" width="60" height="6" fill="#222" />
      </svg>
      <div className="absolute inset-0 led-pattern opacity-25" />
    </div>
  );
}

function WayfindingVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#142042,#04040a_70%)]" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="w1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dd2831" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {/* Totem */}
        <rect x="160" y="60" width="80" height="280" rx="10" fill="#0a0a14" stroke="url(#w1)" strokeWidth="2" />
        {/* Direction arrows */}
        {["A", "B", "C", "D"].map((l, i) => (
          <g key={l} transform={`translate(170, ${85 + i * 60})`}>
            <text x="0" y="20" fontFamily="Inter, sans-serif" fontSize="14" fill="white" fontWeight="600">
              Bloco {l}
            </text>
            <path
              d="M50 13 L60 13 M55 8 L60 13 L55 18"
              stroke="url(#w1)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="-2" y1="32" x2="62" y2="32" stroke="white" strokeWidth="0.5" opacity="0.15" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function LetterVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#2a1450,#04040a_70%)]" />
      <svg viewBox="0 0 800 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="l1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#dd2831" />
            <stop offset="50%" stopColor="#dd2831" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <text
          x="400"
          y="180"
          textAnchor="middle"
          fontFamily="Inter, sans-serif"
          fontSize="110"
          fontWeight="800"
          fill="url(#l1)"
          filter="url(#glow)"
          letterSpacing="-3"
        >
          MEGA
        </text>
      </svg>
      <div className="absolute inset-0 led-pattern opacity-20" />
    </div>
  );
}

function FleetVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#0a3045,#04040a_70%)]" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="f1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#dd2831" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {/* Truck body */}
        <g transform="translate(60,200)">
          <rect x="0" y="0" width="220" height="100" rx="6" fill="url(#f1)" opacity="0.85" />
          <rect x="220" y="20" width="60" height="80" rx="6" fill="#1a1a26" />
          <rect x="225" y="25" width="50" height="40" fill="#2563eb" opacity="0.7" />
          <circle cx="50" cy="115" r="18" fill="#0a0a10" stroke="#444" strokeWidth="3" />
          <circle cx="200" cy="115" r="18" fill="#0a0a10" stroke="#444" strokeWidth="3" />
          <circle cx="260" cy="115" r="18" fill="#0a0a10" stroke="#444" strokeWidth="3" />
          {/* Brand on side */}
          <text x="110" y="60" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="28" fontWeight="800" fill="white">
            EL
          </text>
          <text x="110" y="82" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="3" fill="white" opacity="0.7">
            MÍDIA
          </text>
        </g>
        {/* Road */}
        <line x1="0" y1="330" x2="400" y2="330" stroke="white" strokeWidth="0.5" opacity="0.15" />
      </svg>
    </div>
  );
}
