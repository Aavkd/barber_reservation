"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/Button";

export function BookingCTA() {
  return (
    <section style={{ backgroundColor: "#C9956C" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <h2 className="font-bebas text-4xl md:text-5xl tracking-wide text-brand-wood">
            Prêt pour un nouveau look ?
          </h2>
          <p className="font-inter text-brand-wood/70 text-base md:text-lg max-w-lg leading-relaxed">
            Réservez votre créneau en ligne en quelques secondes. Disponible du mardi au
            dimanche, de 10h à 20h.
          </p>
          <Link
            href="/reservation"
            className={buttonVariants({
              variant: "secondary",
              size: "lg",
              className: "border-brand-wood text-brand-wood hover:bg-brand-wood hover:text-brand-cream",
            })}
          >
            Prendre rendez-vous
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
