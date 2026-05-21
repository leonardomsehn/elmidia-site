"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Download } from "lucide-react";
import { Logo } from "./logo";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Serviços", href: "#servicos" },
  { label: "Como trabalhamos", href: "#processo" },
  { label: "Projetos", href: "#projetos" },
  { label: "Clientes", href: "#clientes" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "pt-2" : "pt-4 sm:pt-6"
        )}
      >
        <div className="container">
          <div
            className={cn(
              "flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 sm:px-6",
              scrolled
                ? "border-white/10 bg-ink-900/80 backdrop-blur-xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]"
                : "border-white/5 bg-white/[0.02] backdrop-blur-md"
            )}
          >
            <a href="#" className="relative z-10 flex items-center gap-2.5">
              <Logo />
            </a>

            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group relative rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="pointer-events-none absolute inset-0 rounded-full bg-white/[0.04] opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <a
                href="/midia-kit.pdf"
                download="EL-Midia-Kit.pdf"
                target="_blank"
                rel="noopener"
                aria-label="Baixar o Mídia Kit da EL Mídia em PDF"
                className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-400 hover:shadow-[0_12px_40px_-8px_rgba(221,40,49,0.7)]"
              >
                <Download className="h-4 w-4" aria-hidden />
                Mídia Kit
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
              </a>
            </div>

            <button
              aria-label="Abrir menu"
              onClick={() => setOpen((o) => !o)}
              className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink-950/85 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-24 rounded-3xl border border-white/10 bg-ink-900/95 p-6 shadow-2xl"
            >
              <nav className="flex flex-col gap-1">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium text-white/80 hover:bg-white/[0.05] hover:text-white"
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </motion.a>
                ))}
              </nav>
              <a
                href="/midia-kit.pdf"
                download="EL-Midia-Kit.pdf"
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-4 text-base font-semibold text-white shadow-[0_12px_40px_-8px_rgba(221,40,49,0.7)]"
              >
                <Download className="h-4 w-4" aria-hidden />
                Baixar Mídia Kit
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
