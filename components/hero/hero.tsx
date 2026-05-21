"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { HeroAerialImage } from "./aerial-image";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/site-config";

// The billboard ships ~25KB of motion code + many DOM nodes.
// Lazy-load it on the client AFTER hydration so it doesn't block FCP/LCP/TBT.
// Reserved height prevents CLS.
const AnimatedBillboard = dynamic(
  () => import("./animated-billboard").then((m) => m.AnimatedBillboard),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="mx-auto h-[460px] w-full max-w-[860px] sm:h-[520px] lg:h-[600px]"
      />
    ),
  }
);

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-40">
      <BackgroundField />

      <div className="container relative">
        {/* Top eyebrow row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <Badge tone="brand">
            <Sparkles className="h-3 w-3" />
            Líder em comunicação visual · Gravataí / RS · há 15+ anos
          </Badge>
        </motion.div>

        {/* Headline — CAIXA ALTA, duas linhas, máximo impacto */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mt-8 text-center"
        >
          <motion.h1
            variants={item}
            className="font-display mx-auto max-w-[1100px] text-balance text-[15vw] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-white sm:text-[11vw] lg:text-[8.6rem]"
            style={{ textShadow: "0 30px 60px rgba(221,40,49,0.18)" }}
          >
            <span className="block">SUA MARCA,</span>
            <span className="relative mt-2 inline-block">
              <span className="text-gradient">IMPOSSÍVEL DE IGNORAR.</span>
              <Underline />
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-9 max-w-2xl text-pretty text-base leading-relaxed text-white/65 sm:text-lg"
          >
            <strong className="text-white">15+ anos</strong> fabricando e instalando fachadas em ACM, front
            light, outdoors e comunicação visual de alto impacto em{" "}
            <strong className="text-white">Gravataí</strong> e região. Sede própria,
            equipe própria, garantia total.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href={siteConfig.links.whatsapp("Olá EL Mídia, quero meu orçamento de comunicação visual em Gravataí.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Solicitar orçamento gratuito via WhatsApp"
              className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-500 px-8 text-sm font-semibold text-white shadow-[0_18px_60px_-12px_rgba(221,40,49,0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-[0_22px_70px_-12px_rgba(221,40,49,0.9)]"
            >
              <span className="relative z-10">Quero meu orçamento gratuito</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href="#projetos"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-7 text-sm font-medium text-white backdrop-blur transition-all hover:border-white/25 hover:bg-white/[0.07]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors group-hover:border-white/30">
                <Play className="h-3 w-3 translate-x-px fill-white text-white" aria-hidden />
              </span>
              Ver projetos entregues
            </a>
          </motion.div>

          {/* Trust microcopy */}
          <motion.div
            variants={item}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/45"
          >
            <Trust label="15+ anos em Gravataí" />
            <Trust label="Sede e fábrica própria" />
            <Trust label="Atendimento em 24h" />
            <Trust label="Garantia em todos os projetos" />
          </motion.div>
        </motion.div>

        {/* Centerpiece billboard */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20"
        >
          <AnimatedBillboard />
        </motion.div>

        {/* Logo strip */}
        <LogoMarquee />
      </div>
    </section>
  );
}

function Underline() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 12"
      preserveAspectRatio="none"
      className="absolute -bottom-2 left-0 h-2 w-full opacity-90"
    >
      <defs>
        <linearGradient id="hl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#dd2831" stopOpacity="0" />
          <stop offset="30%" stopColor="#dd2831" />
          <stop offset="70%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M2 6 Q150 -2 298 6"
        stroke="url(#hl)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function Trust({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-1 w-1 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(221,40,49,0.9)]" />
      {label}
    </span>
  );
}

function BackgroundField() {
  return (
    <>
      <HeroAerialImage />

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid mask-radial-fade opacity-[0.35]"
      />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -z-10 h-[600px] w-[1100px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(37,99,235,0.45), rgba(221,40,49,0.22) 50%, transparent 75%)",
          filter: "blur(60px)",
        }}
      />
      <Skyline />
      <Particles />
    </>
  );
}

function Skyline() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1400 200"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 w-full opacity-[0.18]"
    >
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#04040a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 200 L0 130 L40 130 L40 90 L80 90 L80 110 L120 110 L120 70 L160 70 L160 100 L200 100 L200 50 L240 50 L240 80 L280 80 L280 60 L320 60 L320 95 L360 95 L360 75 L400 75 L400 110 L440 110 L440 65 L480 65 L480 90 L520 90 L520 50 L560 50 L560 80 L600 80 L600 30 L640 30 L640 70 L680 70 L680 95 L720 95 L720 55 L760 55 L760 85 L800 85 L800 60 L840 60 L840 100 L880 100 L880 75 L920 75 L920 105 L960 105 L960 70 L1000 70 L1000 95 L1040 95 L1040 50 L1080 50 L1080 85 L1120 85 L1120 70 L1160 70 L1160 100 L1200 100 L1200 60 L1240 60 L1240 90 L1280 90 L1280 110 L1320 110 L1320 80 L1360 80 L1360 100 L1400 100 L1400 200 Z"
        fill="url(#sk)"
      />
    </svg>
  );
}

function Particles() {
  // 5 instead of 10 — same atmosphere, half the GPU work; hidden on mobile.
  const dots = [
    { x: 18, y: 70, s: 1.4, d: 0.4 },
    { x: 45, y: 80, s: 1.2, d: 1.2 },
    { x: 72, y: 65, s: 1.4, d: 0.6 },
    { x: 85, y: 30, s: 1.1, d: 2 },
    { x: 14, y: 50, s: 1, d: 1 },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
      {dots.map((p, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4, 1, 0] }}
          transition={{
            duration: 8 + (i % 3) * 2,
            delay: p.d,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute h-1 w-1 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: `scale(${p.s})`,
          }}
        />
      ))}
    </div>
  );
}

function LogoMarquee() {
  const left = ["Cachoeirinha", "Alvorada", "Glorinha", "Viamão"];
  const right = ["Porto Alegre", "Canoas", "Sapucaia do Sul", "Esteio"];

  return (
    <div className="mt-20 sm:mt-28">
      <div className="text-center font-mono text-[10px] uppercase tracking-[0.32em] text-white/40">
        Da nossa sede instalamos em toda a região
      </div>

      {/*
        Desktop: tudo numa linha (esquerda · GRAVATAÍ · direita)
        Mobile/tablet: stack centralizado
      */}
      <div className="mt-8 flex flex-col items-center justify-center gap-5 lg:flex-row lg:gap-8">
        {/* Left cities — single row, no wrap */}
        <ul className="flex flex-nowrap items-center justify-center gap-x-7 whitespace-nowrap text-sm font-medium uppercase tracking-[0.16em] text-white/45 lg:justify-end">
          {left.map((c) => (
            <li
              key={c}
              className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-white/70"
            >
              <span className="h-1 w-1 rotate-45 bg-brand-500/60" />
              {c}
            </li>
          ))}
        </ul>

        {/* Center HQ — Gravataí grande com pino */}
        <div className="relative flex shrink-0 items-center gap-3 rounded-2xl border border-brand-500/30 bg-gradient-to-br from-brand-500/15 to-bolt-500/10 px-5 py-2.5 shadow-[0_20px_60px_-15px_rgba(221,40,49,0.4)] backdrop-blur">
          <span
            aria-hidden
            className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-brand-500/40 to-bolt-500/30 opacity-60 blur-lg"
          />
          <PinIcon className="h-5 w-5 text-brand-400" />
          <div className="leading-tight">
            <div className="font-display text-xl font-bold uppercase tracking-tight text-white sm:text-2xl">
              Gravataí
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/55">
              Sede &amp; Fábrica · RS
            </div>
          </div>
        </div>

        {/* Right cities — single row, no wrap */}
        <ul className="flex flex-nowrap items-center justify-center gap-x-4 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.12em] text-white/40 lg:justify-start">
          {right.map((c) => (
            <li
              key={c}
              className="inline-flex shrink-0 items-center gap-1.5 transition-colors hover:text-white/70"
            >
              <span className="h-1 w-1 rotate-45 bg-brand-500/60" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1"
      className={className}
      aria-hidden
    >
      <path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 7 12 8 12s8-6.75 8-12c0-4.42-3.58-8-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z" />
    </svg>
  );
}
