"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * AnimatedBillboard — a cinematic OUTDOOR (frontlight) billboard.
 * Wide 16:6 ratio, twin support poles, three frontlight spots, light cones.
 * Pure CSS 3D transforms + Framer Motion. No WebGL.
 */
export function AnimatedBillboard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotY = useSpring(useTransform(mx, [-1, 1], [-10, 10]), {
    stiffness: 60,
    damping: 18,
  });
  const rotX = useSpring(useTransform(my, [-1, 1], [6, -6]), {
    stiffness: 60,
    damping: 18,
  });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    // Respect users who prefer no motion
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    // Throttle mouse move to the browser's paint frame (≈60 fps)
    let raf = 0;
    let pendingX = 0;
    let pendingY = 0;
    let scheduled = false;

    const flush = () => {
      mx.set(pendingX);
      my.set(pendingY);
      scheduled = false;
    };
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      pendingX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pendingY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!scheduled) {
        scheduled = true;
        raf = requestAnimationFrame(flush);
      }
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };

    // Passive listener — never blocks scroll
    window.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      el?.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [mx, my]);

  // Auto-cycle the billboard creative every few seconds
  useEffect(() => {
    const i = setInterval(() => setActive((a) => (a + 1) % slides.length), 4500);
    return () => clearInterval(i);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="perspective-2000 relative mx-auto h-[460px] w-full max-w-[860px] sm:h-[520px] lg:h-[600px]"
    >
      {/* Ambient halo behind — static (no infinite rotation; cheap to paint) */}
      <div
        aria-hidden
        className="glow-conic absolute inset-0 -z-10 rounded-full opacity-50"
      />

      {/* Main floating outdoor */}
      <motion.div
        style={{ rotateY: rotY, rotateX: rotX }}
        animate={{ y: [0, -8, 0] }}
        transition={{
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
        className="preserve-3d relative h-full w-full"
      >
        {/* OUTDOOR PANEL — 16:6 wide ratio */}
        <div className="preserve-3d absolute left-1/2 top-[14%] h-[230px] w-[600px] -translate-x-1/2 sm:h-[260px] sm:w-[680px] lg:h-[300px] lg:w-[780px]">
          {/* Outer metallic frame with red top accent */}
          <div className="relative h-full w-full rounded-[14px] bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 p-[6px] shadow-[0_30px_60px_-25px_rgba(221,40,49,0.45)]">
            {/* Red branding strip on top of frame */}
            <div className="absolute -top-1 left-3 right-3 h-1.5 rounded-t-md bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 shadow-[0_0_15px_rgba(221,40,49,0.6)]" />

            {/* Inner advertising surface */}
            <div className="relative h-full w-full overflow-hidden rounded-[10px] border border-white/10 bg-ink-950">
              {/* Soft gradient backdrop */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, #0a0e2a 0%, #04040a 45%, #2a0809 100%)",
                }}
              />
              {/* Subtle paper/canvas texture */}
              <div className="absolute inset-0 opacity-[0.06] film-grain" />

              {/* Front-light wash from below — illumination effect */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
                style={{
                  background:
                    "linear-gradient(to top, rgba(255,210,160,0.18), rgba(255,180,120,0.08) 40%, transparent 80%)",
                }}
              />
              {/* Top edge reflection */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
              />

              {/* Creative slot — rotates between ads */}
              <div className="relative z-10 flex h-full w-full items-center justify-center px-8 py-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center"
                  >
                    {slides[active]}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Brand plate — bottom-right corner */}
              <div className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded border border-white/10 bg-black/50 px-2 py-0.5 font-mono text-[8px] uppercase tracking-widest text-white/60 backdrop-blur">
                <span className="inline-block h-1 w-1 rounded-full bg-brand-500" />
                EL Mídia · Outdoor
              </div>
              {/* Locator tag — bottom-left corner */}
              <div className="absolute bottom-2 left-2 font-mono text-[8px] uppercase tracking-widest text-white/40">
                BR · RS · Gravataí · Av. Principal
              </div>
            </div>
          </div>

          {/* FRONT LIGHTS — three spotlights mounted on a metal arm at the BOTTOM */}
          <div className="absolute -bottom-5 left-1/2 flex w-[78%] -translate-x-1/2 justify-between">
            <Spotlight />
            <Spotlight />
            <Spotlight />
          </div>

          {/* SUPPORT POLES — twin steel poles going down */}
          <div className="absolute left-[28%] top-full h-[110px] w-[10px] bg-gradient-to-b from-zinc-600 via-zinc-700 to-zinc-800 shadow-[inset_-2px_0_0_rgba(0,0,0,0.4),inset_2px_0_0_rgba(255,255,255,0.08)]" />
          <div className="absolute right-[28%] top-full h-[110px] w-[10px] bg-gradient-to-b from-zinc-600 via-zinc-700 to-zinc-800 shadow-[inset_-2px_0_0_rgba(0,0,0,0.4),inset_2px_0_0_rgba(255,255,255,0.08)]" />
          {/* Base ground */}
          <div className="absolute left-1/2 h-[6px] w-[60%] -translate-x-1/2 rounded-full bg-gradient-to-b from-zinc-700/80 to-zinc-900/0 blur-[1px]" style={{ top: "calc(100% + 108px)" }} />

          {/* Floor reflection */}
          <div
            aria-hidden
            className="absolute inset-x-0 -bottom-40 h-32 opacity-30 blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(221,40,49,0.6), rgba(37,99,235,0.5), transparent 70%)",
            }}
          />
        </div>

        {/* Floating sub-cards (parallax depth, unchanged behavior) */}
        <FloatingCard
          className="left-[-2%] top-[8%] hidden md:flex"
          translateZ={120}
          delay={0.2}
          icon={<DotGrid />}
          title="Material"
          metric="ACM premium + LED"
        />
        <FloatingCard
          className="right-[-2%] top-[6%] hidden md:flex"
          translateZ={150}
          delay={0.4}
          icon={<WaveLines />}
          title="Visibilidade"
          metric="Mídia 24 horas"
        />
        <FloatingCard
          className="bottom-[14%] left-[2%] hidden md:flex"
          translateZ={140}
          delay={0.6}
          icon={<PinIcon />}
          title="Cobertura"
          metric="Gravataí · região"
        />
        <FloatingCard
          className="bottom-[10%] right-[2%] hidden md:flex"
          translateZ={100}
          delay={0.8}
          icon={<ChartIcon />}
          title="Entrega"
          metric="Rapidez & garantia"
        />
      </motion.div>

      {/* Soft ambient floor light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 55%, rgba(221,40,49,0.18), transparent 60%)",
        }}
      />
    </div>
  );
}

/** A single frontlight spotlight with arm + bulb + projected light cone */
function Spotlight() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Light cone projected UP onto the panel */}
      <div
        aria-hidden
        className="absolute bottom-full -translate-x-1/2 left-1/2"
        style={{
          width: "120px",
          height: "180px",
          background:
            "radial-gradient(ellipse 60% 100% at 50% 100%, rgba(255,210,160,0.28), rgba(255,180,120,0.08) 50%, transparent 80%)",
          filter: "blur(2px)",
          transform: "translateX(-50%) translateY(20%)",
          mixBlendMode: "screen",
        }}
      />
      {/* Mounting arm */}
      <div className="h-3 w-[2px] bg-gradient-to-b from-zinc-500 to-zinc-700" />
      {/* Bulb housing */}
      <div className="relative h-4 w-7 rounded-b-[10px] bg-gradient-to-b from-zinc-600 to-zinc-800 shadow-[inset_0_-1px_0_rgba(0,0,0,0.5)]">
        {/* Bulb glow */}
        <div
          className="absolute inset-x-1 top-1 h-1 rounded-full bg-amber-200 shadow-[0_0_10px_rgba(255,210,160,0.9)]"
          style={{ filter: "blur(0.5px)" }}
        />
      </div>
    </div>
  );
}

function FloatingCard({
  className,
  translateZ = 80,
  delay = 0,
  icon,
  title,
  metric,
}: {
  className?: string;
  translateZ?: number;
  delay?: number;
  icon: React.ReactNode;
  title: string;
  metric: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transform: `translateZ(${translateZ}px)` }}
      className={cn(
        "absolute z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/95 px-4 py-3 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      <motion.div
        // Duration derived from `delay` so each card pulses at a different cadence
        // without using Math.random (which would break SSR/CSR determinism).
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-3"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-brand-500/40 to-bolt-500/40 text-white">
          {icon}
        </div>
        <div className="leading-tight">
          <div className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            {title}
          </div>
          <div className="text-sm font-medium text-white">{metric}</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* Slides shown inside the outdoor — solid colors, no gradient */
const slides = [
  // 1 — Big brand statement
  <div key="1" className="space-y-3">
    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-400">
      Fachada · ACM · LED
    </div>
    <div className="font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-4xl">
      Sua marca,<br />
      <span className="text-brand-500">impossível de ignorar.</span>
    </div>
  </div>,
  // 2 — Authority
  <div key="2" className="space-y-3">
    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-bolt-300">
      Liderança · Gravataí / RS
    </div>
    <div className="font-display text-3xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-4xl">
      15 anos<br />
      <span className="text-bolt-400">construindo presença.</span>
    </div>
  </div>,
  // 3 — Stats burst
  <div key="3" className="flex items-end justify-center gap-6">
    <div>
      <div className="font-display text-5xl font-bold text-white sm:text-6xl">15+</div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-white/50">
        Anos de mercado
      </div>
    </div>
    <div className="h-12 w-px bg-white/15" />
    <div>
      <div className="font-display text-5xl font-bold text-brand-500 sm:text-6xl">+500</div>
      <div className="font-mono text-[10px] uppercase tracking-widest text-white/50">
        Marcas atendidas
      </div>
    </div>
  </div>,
  // 4 — One-stop shop
  <div key="4" className="space-y-3">
    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-400">
      Garantia &amp; norma técnica
    </div>
    <div className="font-display text-2xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-3xl">
      Projeto, fábrica e instalação,<br />
      <span className="text-brand-500">tudo em um só lugar.</span>
    </div>
  </div>,
];

/* Tiny inline icons (no extra dependency for these) */
function DotGrid() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <circle key={`${r}-${c}`} cx={2 + c * 5} cy={2 + r * 5} r="1.2" />
        ))
      )}
    </svg>
  );
}
function WaveLines() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M1 8 Q4 2 7 8 T13 8" />
      <path d="M1 12 Q4 6 7 12 T13 12" opacity="0.5" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M7 1.5c-2.5 0-4.5 2-4.5 4.5 0 3 4.5 6.5 4.5 6.5s4.5-3.5 4.5-6.5c0-2.5-2-4.5-4.5-4.5z" />
      <circle cx="7" cy="6" r="1.6" />
    </svg>
  );
}
function ChartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M2 11 L2 7" />
      <path d="M6 11 L6 4" />
      <path d="M10 11 L10 2" />
    </svg>
  );
}
