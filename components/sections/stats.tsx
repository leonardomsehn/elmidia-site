"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

const stats = [
  { value: 15, suffix: "+ anos", label: "Referência em comunicação visual em Gravataí", tone: "text-white" },
  { value: 500, suffix: "+", label: "Marcas com presença instalada na região", tone: "text-gradient-blue" },
  { value: 100, suffix: "%", label: "Projetos com garantia e norma técnica", tone: "text-white" },
  { value: 24, suffix: "h", label: "Resposta de orçamento útil", tone: "text-gradient" },
];

function useCount(target: number, run: boolean, durationMs = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, durationMs]);
  return n;
}

function Stat({
  value,
  suffix,
  label,
  tone,
  run,
}: (typeof stats)[number] & { run: boolean }) {
  const n = useCount(value, run);
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div
        className={cn(
          "font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl",
          tone
        )}
      >
        {n}
        {suffix}
      </div>
      <div className="text-sm font-medium text-white/60">{label}</div>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative isolate py-20 sm:py-24">
      <div className="container">
        <div
          ref={ref}
          className="grid grid-cols-2 gap-y-10 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-10"
        >
          {stats.map((s) => (
            <Stat key={s.label} {...s} run={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
