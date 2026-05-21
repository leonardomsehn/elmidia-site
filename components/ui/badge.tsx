import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  dot?: boolean;
  tone?: "default" | "brand" | "bolt";
}

export function Badge({
  className,
  children,
  dot = true,
  tone = "default",
  ...props
}: BadgeProps) {
  const dotColor = {
    default: "bg-white",
    brand: "bg-brand-500",
    bolt: "bg-bolt-400",
  }[tone];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/80 backdrop-blur",
        className
      )}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={cn(
              "absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping",
              dotColor
            )}
          />
          <span
            className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", dotColor)}
          />
        </span>
      )}
      {children}
    </div>
  );
}
