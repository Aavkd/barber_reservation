"use client";

import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface ReviewCardProps {
  quote: string;
  author: string;
  rating?: number;
  source?: string;
  className?: string;
}

export function ReviewCard({
  quote,
  author,
  rating = 5,
  source = "Google",
  className,
}: ReviewCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 p-6 border border-brand-border rounded-sm bg-brand-black/80 backdrop-blur-sm",
        className
      )}
    >
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className="fill-brand-gold text-brand-gold"
          />
        ))}
      </div>
      <blockquote className="font-inter text-brand-cream/90 text-sm leading-relaxed italic flex-1">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <footer className="flex items-center justify-between">
        <span className="font-montserrat font-semibold text-brand-cream text-sm">
          — {author}
        </span>
        <span className="font-inter text-brand-charcoal text-xs">{source}</span>
      </footer>
    </div>
  );
}
