import dynamic from "next/dynamic";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero/hero";

// Below-the-fold sections are lazy-loaded to keep the initial bundle small.
// Animations live inside these chunks, so deferring them improves TTI on slow devices.
const Services = dynamic(() => import("@/components/sections/services").then((m) => m.Services));
const Stats = dynamic(() => import("@/components/sections/stats").then((m) => m.Stats));
const Manifest = dynamic(() => import("@/components/sections/manifest").then((m) => m.Manifest));
const Process = dynamic(() => import("@/components/sections/process").then((m) => m.Process));
const Portfolio = dynamic(() => import("@/components/sections/portfolio").then((m) => m.Portfolio));
const Clients = dynamic(() => import("@/components/sections/clients").then((m) => m.Clients));
const FAQ = dynamic(() => import("@/components/sections/faq").then((m) => m.FAQ));
const CTA = dynamic(() => import("@/components/sections/cta").then((m) => m.CTA));
const Footer = dynamic(() => import("@/components/sections/footer").then((m) => m.Footer));
const WhatsAppFab = dynamic(() => import("@/components/whatsapp-fab").then((m) => m.WhatsAppFab), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo" className="relative min-h-screen overflow-hidden">
        <Hero />
        <Services />
        <Stats />
        <Manifest />
        <Process />
        <Portfolio />
        <Clients />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
