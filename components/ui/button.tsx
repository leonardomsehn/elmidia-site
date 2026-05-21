"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-white text-ink-950 shadow-[0_10px_40px_-12px_rgba(255,255,255,0.4)] hover:shadow-[0_18px_60px_-12px_rgba(221,40,49,0.7)] hover:-translate-y-0.5",
        brand:
          "bg-brand-500 text-white shadow-[0_10px_40px_-10px_rgba(221,40,49,0.7)] hover:bg-brand-400 hover:shadow-[0_22px_60px_-12px_rgba(221,40,49,0.9)] hover:-translate-y-0.5",
        bolt:
          "bg-gradient-to-br from-bolt-400 to-bolt-600 text-white shadow-[0_10px_40px_-10px_rgba(37,99,235,0.7)] hover:shadow-[0_22px_60px_-12px_rgba(37,99,235,0.9)] hover:-translate-y-0.5",
        ghost:
          "border border-white/10 bg-white/[0.03] text-white backdrop-blur hover:bg-white/[0.07] hover:border-white/20",
        outline:
          "border border-white/15 bg-transparent text-white hover:bg-white/[0.04] hover:border-white/30",
        link: "text-white underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        xl: "h-16 px-10 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
        {(variant === "bolt" || variant === "brand") && (
          <span
            aria-hidden
            className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(120% 80% at 50% 0%, rgba(255,255,255,0.25), transparent 60%)",
            }}
          />
        )}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
