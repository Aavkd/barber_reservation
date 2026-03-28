"use client";

import { cn } from "@/lib/utils";

type IconComponent = React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

interface ServiceCardProps {
  icon: IconComponent;
  title: string;
  description: string;
  price: string;
  className?: string;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  price,
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col gap-4 p-6 border border-brand-border rounded-sm bg-brand-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(201,149,108,0.15)] hover:border-brand-gold/30",
        className
      )}
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-brand-wood text-brand-gold transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-brand-wood">
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <div className="flex-1">
        <h3 className="font-montserrat font-semibold text-brand-cream text-lg mb-2">
          {title}
        </h3>
        <p className="font-inter text-brand-charcoal text-sm leading-relaxed">
          {description}
        </p>
      </div>
      <div className="pt-3 border-t border-brand-border">
        <span className="font-montserrat font-semibold text-brand-gold text-base">
          {price}
        </span>
      </div>
    </div>
  );
}
