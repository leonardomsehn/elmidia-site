import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.brand,
    short_name: "EL Mídia",
    description: siteConfig.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#04040a",
    theme_color: "#04040a",
    lang: "pt-BR",
    orientation: "portrait-primary",
    icons: [
      { src: "/favicon-dark-32.png", sizes: "32x32", type: "image/png", purpose: "any" },
      { src: "/favicon-dark-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/favicon-dark.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
