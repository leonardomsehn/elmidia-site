import { Compass, Pencil, Hammer, Truck, Radio } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    icon: Compass,
    n: "01",
    title: "Visita técnica",
    desc: "Vamos até o seu ponto — análise de visibilidade, briefing de marca e leitura do entorno urbano. Sem custo.",
  },
  {
    icon: Pencil,
    n: "02",
    title: "Projeto & simulação",
    desc: "Conceito visual, projeto técnico em ACM/LED e simulação realista da peça aprovada antes da fábrica.",
  },
  {
    icon: Hammer,
    n: "03",
    title: "Fabricação própria",
    desc: "Produção em fábrica própria em Gravataí, dentro da norma elétrica e com controle em cada etapa.",
  },
  {
    icon: Truck,
    n: "04",
    title: "Instalação certificada",
    desc: "Equipe própria com equipamentos de altura, sinalização e logística para toda Gravataí e região.",
  },
  {
    icon: Radio,
    n: "05",
    title: "Garantia & manutenção",
    desc: "Acompanhamento pós-instalação, suporte rápido e planos de manutenção preventiva para sua marca brilhar sempre.",
  },
];

export function Process() {
  return (
    <section
      id="processo"
      className="relative isolate scroll-mt-24 py-28 sm:py-36"
    >
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Como trabalhamos"
          tone="bolt"
          title={
            <>
              Tudo sob o mesmo teto, aqui em Gravataí:{" "}
              <span className="text-gradient">projeto, fábrica e instalação.</span>
            </>
          }
          description="Você fala com uma equipe só, do primeiro orçamento até a entrega final. Sem terceirização, sem retrabalho, sem surpresa no prazo."
          className="mx-auto"
        />

        <div className="relative mt-20">
          {/* Connector line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />

          <div className="relative grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal
                key={s.n}
                delay={i * 80}
                className="contain-card group relative h-full"
              >
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-white/40">
                      {s.n}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-brand-500/30 to-bolt-500/30 text-white">
                      <s.icon className="h-4 w-4" aria-hidden />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-grow text-sm leading-relaxed text-white/55">
                    {s.desc}
                  </p>

                  <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: "radial-gradient(circle, rgba(221,40,49,0.55), transparent 70%)",
                    }}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
