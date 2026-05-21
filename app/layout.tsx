import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { StructuredData } from "@/components/seo/structured-data";

// Only ship the weights actually used in the page → smaller font CSS + fewer requests.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700"],
  preload: true,
});

const title = `${siteConfig.brand} — Fachadas em ACM, Front Light e Comunicação Visual em Gravataí · RS`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s · ${siteConfig.brand}`,
  },
  description: siteConfig.description,
  keywords: [
    "comunicação visual Gravataí",
    "fachadas em ACM Gravataí",
    "fachada comercial Gravataí",
    "front light Gravataí",
    "outdoor Gravataí",
    "placas de esquina Gravataí RS",
    "letras caixa LED Gravataí",
    "totens iluminados Gravataí",
    "impressão digital grande formato RS",
    "mídia OOH Rio Grande do Sul",
    "comunicação visual região metropolitana Porto Alegre",
    "EL Mídia",
    "EL Mídia Gravataí",
    "ACM Gravataí",
  ],
  authors: [{ name: siteConfig.brand, url: siteConfig.url }],
  creator: siteConfig.brand,
  publisher: siteConfig.brand,
  applicationName: siteConfig.brand,
  category: "Comunicação Visual",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.brand,
    title,
    description: siteConfig.shortDescription,
    url: siteConfig.url,
    locale: "pt_BR",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brand} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.shortDescription,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    // Adapts to the browser/OS theme: black silhouette on light, white on dark.
    icon: [
      {
        url: "/favicon-light.png",
        type: "image/png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.png",
        type: "image/png",
        media: "(prefers-color-scheme: dark)",
      },
      // Fallbacks for browsers that don't pick by media (uses the dark one,
      // which is the most common modern OS default).
      { url: "/favicon-dark-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-dark-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/favicon-dark-192.png", sizes: "180x180", type: "image/png" },
    ],
  },
  verification: {
    // google: "TODO: substituir pelo token quando estiver disponível",
  },
};

export const viewport: Viewport = {
  themeColor: "#04040a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        {/* DNS / TLS warm-up to WhatsApp Web (FAB target) */}
        <link rel="dns-prefetch" href="https://api.whatsapp.com" />
        <link rel="preconnect" href="https://api.whatsapp.com" />
        {/* Note: next/image with priority auto-emits the LCP preload tag
            for the aerial — no need to repeat it here. */}
      </head>
      <body className="font-sans antialiased">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
