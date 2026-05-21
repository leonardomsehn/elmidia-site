"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Hero background — aerial photo of Gravataí.
 *
 * Performance:
 * - Source JPG is hand-compressed (~310 KB) — fast LCP.
 * - Pre-built AVIF (~276 KB) ships under public/ for browsers that prefer it.
 * - next/image converts on demand to WebP/AVIF for screens that benefit.
 * - priority + fetchPriority "high" — Next preloads this as the LCP image.
 */
export function HeroAerialImage() {
  const [src, setSrc] = useState("/aerial-gravatai.jpg");

  return (
    <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
      <Image
        src={src}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={72}
        className="object-cover object-center opacity-[0.42] [filter:saturate(0.9)_contrast(1.05)]"
        onError={() => {
          if (src !== "/aerial-gravatai.svg") setSrc("/aerial-gravatai.svg");
        }}
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4IDgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMyYTE4MTIiLz48L3N2Zz4="
      />
      {/* Lighter top, darker bottom — keeps headline crisp while letting the photo show */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(4,4,10,0.30) 0%, rgba(4,4,10,0.55) 45%, rgba(4,4,10,0.92) 100%)",
        }}
      />
      {/* Subtle brand tint */}
      <div
        className="absolute inset-0 mix-blend-color opacity-25"
        style={{
          background:
            "linear-gradient(135deg, rgba(221,40,49,0.55), rgba(37,99,235,0.4))",
        }}
      />
    </div>
  );
}
