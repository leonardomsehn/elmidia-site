"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqItems } from "@/components/seo/structured-data";

/**
 * FAQ — visible Q&A pairs that mirror the FAQPage JSON-LD in
 * structured-data.tsx (Google rich snippet requirement).
 *
 * Accordion uses CSS grid `grid-template-rows: 0fr → 1fr` trick to animate
 * height without JS measurement and without framer-motion overhead.
 */
export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate scroll-mt-24 py-24 sm:py-32"
    >
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Perguntas frequentes"
          tone="brand"
          title={
            <span id="faq-title">
              Tudo o que você precisa saber <span className="text-gradient">antes de pedir um orçamento.</span>
            </span>
          }
          description="Não achou sua dúvida? Chama no WhatsApp — respondemos em até 24h úteis."
          className="mx-auto"
        />

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60">
          {faqItems.map((item, i) => (
            <FaqRow key={item.q} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqRow({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="group">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-white/[0.03] sm:px-8 sm:py-6"
      >
        <span className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
          {q}
        </span>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors group-hover:border-brand-500/50"
          aria-hidden
        >
          {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <p className="min-h-0 overflow-hidden px-6 text-[15px] leading-relaxed text-white/65 sm:px-8">
          <span className="block pb-6 sm:pb-7">{a}</span>
        </p>
      </div>
    </div>
  );
}
