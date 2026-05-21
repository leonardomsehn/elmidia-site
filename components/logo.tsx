"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Official EL Mídia logo (horizontal lockup).
 *
 * The source PNG is dark navy + black + red accent. On the dark theme of the
 * site we render it pure white via CSS filter — keeps the silhouette, ditches
 * contrast issues. Hover restores a hint of red glow.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative inline-flex items-center", className)}>
      <Image
        src="/logo.png"
        alt="EL Mídia — Comunicação Visual"
        width={1546}
        height={200}
        priority
        className="h-7 w-auto select-none [filter:brightness(0)_invert(1)] transition-[filter] duration-300 hover:[filter:brightness(0)_invert(1)_drop-shadow(0_0_8px_rgba(221,40,49,0.6))] sm:h-8"
      />
    </div>
  );
}
