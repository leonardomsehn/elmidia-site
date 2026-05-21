import { Badge } from "./badge";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  tone?: "default" | "brand" | "bolt";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  tone = "brand",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <Badge tone={tone}>{eyebrow}</Badge>
        </Reveal>
      )}
      <Reveal
        as="h2"
        delay={50}
        className={cn(
          "font-display text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl",
          align === "center" ? "max-w-3xl" : "max-w-2xl"
        )}
      >
        {title}
      </Reveal>
      {description && (
        <Reveal
          as="p"
          delay={150}
          className={cn(
            "text-pretty text-base leading-relaxed text-white/60 sm:text-lg",
            align === "center" ? "max-w-2xl" : "max-w-xl"
          )}
        >
          {description}
        </Reveal>
      )}
    </div>
  );
}
