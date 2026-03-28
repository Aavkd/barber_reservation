"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";
import { buttonVariants } from "@/lib/button-variants";

export { buttonVariants };

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-montserrat font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-brand-gold text-brand-wood hover:bg-[#b8845a] shadow-lg hover:shadow-brand-gold/25":
              variant === "primary",
            "border border-brand-cream text-brand-cream hover:bg-brand-cream hover:text-brand-black":
              variant === "secondary",
            "text-brand-cream hover:text-brand-gold":
              variant === "ghost",
          },
          {
            "px-4 py-2 text-sm rounded-sm": size === "sm",
            "px-6 py-3 text-base rounded-sm": size === "md",
            "px-8 py-4 text-lg rounded-sm": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };
