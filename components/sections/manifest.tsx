"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/reveal";

// Palavras curtas (≤9 chars) para nunca quebrar em 3 linhas
const rotatingWords = ["PRESENÇA", "IMPACTO", "LIDERANÇA", "MEMÓRIA", "DESEJO"];

const pillars = [
  {
    n: "01",
    title: "Rapidez & agilidade",
    desc: "Entregamos no prazo combinado — visita técnica, projeto e instalação dentro do cronograma fechado no primeiro orçamento.",
  },
  {
    n: "02",
    title: "Qualidade & garantia",
    desc: "Materiais de primeira linha, mão-de-obra qualificada e garantia escrita em todos os serviços. Norma técnica respeitada do parafuso ao módulo LED.",
  },
  {
    n: "03",
    title: "Clientes satisfeitos",
    desc: "Mais de 500 marcas instaladas em Gravataí e cidades vizinhas — atendendo do varejo de bairro à indústria regional.",
  },
];

export function Manifest() {
  return (
    <section className="relative isolate py-28 sm:py-36">
      {/* Static ambient orb — no scroll tracking (was costing one rAF per scroll px) */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "conic-gradient(from 90deg, rgba(221,40,49,0.5), rgba(37,99,235,0.5), rgba(221,40,49,0.4), rgba(37,99,235,0.5))",
          }}
        />
      </div>

      <div className="container">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.32em] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(221,40,49,0.9)]" />
            Por que EL Mídia · Desde 2010
          </Reveal>

          <Reveal
            as="h2"
            delay={80}
            className="mt-6 font-display text-balance text-4xl font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl"
          >
            Não vendemos mídia.
          </Reveal>

          <Reveal
            delay={160}
            className="mt-3 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:whitespace-nowrap sm:text-5xl lg:text-7xl"
          >
            {/* Mobile: "Construímos" e a palavra rotativa em linhas separadas
                Desktop: tudo numa linha só (whitespace-nowrap acima) */}
            <span className="block sm:inline">Construímos </span>
            <RotatingWord />
          </Reveal>

          <Reveal
            as="p"
            delay={240}
            className="mx-auto mt-9 max-w-2xl text-pretty text-base leading-relaxed text-white/60 sm:text-lg"
          >
            <span className="font-semibold text-white">15 anos na rua de Gravataí</span>,
            instalando marca, garantindo prazo e respondendo na norma. Quando a EL Mídia
            entra no projeto, sua marca para de ser mídia genérica e vira{" "}
            <span className="text-white">referência da cidade</span>.
          </Reveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal
              key={p.n}
              delay={i * 80}
              className="contain-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 p-6 transition-all hover:-translate-y-1 hover:border-brand-500/30"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-white/40">
                  {p.n}
                </span>
                <span className="h-2 w-2 rounded-full bg-brand-500 shadow-[0_0_10px_rgba(221,40,49,0.9)]" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-white">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Word rotator — CSS-only fade via key change. No framer-motion. */
function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % rotatingWords.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <span
      key={rotatingWords[i]}
      className="inline-block text-brand-500 [animation:rotateWordIn_0.45s_cubic-bezier(0.22,1,0.36,1)_both]"
    >
      {rotatingWords[i]}.
    </span>
  );
}
