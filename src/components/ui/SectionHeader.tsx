"use client";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4", centered && "items-center text-center", className)}>
      <h2 className="font-bebas text-4xl md:text-5xl tracking-wide text-brand-cream">
        {title}
      </h2>
      <div className={cn("w-16 h-0.5 bg-brand-gold", centered && "mx-auto")} />
      {subtitle && (
        <p className="font-inter text-brand-charcoal text-base md:text-lg max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
