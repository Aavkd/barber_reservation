"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

const HIDE_ON_PATHS = ["/reservation"];

export function MobileBookingBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 3000);

    const handleScroll = () => {
      if (window.scrollY > 100) setVisible(true);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const hidden = HIDE_ON_PATHS.includes(pathname);

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.div
          key="mobile-booking-bar"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
          aria-label="Réserver un créneau"
        >
          <div className="bg-brand-black/95 backdrop-blur-md border-t border-brand-border px-4 py-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-montserrat text-xs font-semibold text-brand-cream/60 uppercase tracking-wider leading-none mb-0.5">
                BarberShop · Nanterre
              </p>
              <p className="font-inter text-xs text-brand-charcoal leading-none">
                Mar–Dim · 10:00–20:00
              </p>
            </div>
            <Link
              href="/reservation"
              className={cn(
                "shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-sm",
                "bg-brand-gold text-brand-wood font-montserrat font-semibold text-sm",
                "hover:bg-[#b8845a] transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black",
                "min-h-[44px]"
              )}
            >
              <CalendarDays size={16} aria-hidden="true" />
              Réserver
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
