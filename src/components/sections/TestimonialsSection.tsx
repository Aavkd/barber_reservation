"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const reviews = [
  {
    quote:
      "Mohamed est le meilleur coiffeur du coin, toujours le sourire et c'est quelqu'un de sociable. Il propose des tarifs que je n'ai jamais vus ailleurs et le résultat est remarquable.",
    author: "Thibault Ramos",
    rating: 5,
    source: "Google",
  },
  {
    quote:
      "Ahmed meilleur coiffeur de Nanterre et le moins cher — 15€ barbe coupe et soin du visage. Il vous accueille comme à la maison et vous n'êtes jamais déçus.",
    author: "Fayssel Yakhoui",
    rating: 5,
    source: "Google",
  },
  {
    quote:
      "Ahmed est un coiffeur professionnel et expérimenté qui propose un service de qualité. J'ai adoré mon expérience dans ce salon de coiffure ! Je vous conseille vivement de tenter.",
    author: "Client Google",
    rating: 5,
    source: "Google",
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
  };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  useEffect(() => {
    if (!paused) startTimer();
    else stopTimer();
    return stopTimer;
  }, [paused]);

  return (
    <section className="py-20 lg:py-28" style={{ backgroundColor: "#111111" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <SectionHeader title="Ce que disent nos clients" />
        </motion.div>

        <div
          className="relative max-w-2xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden min-h-[220px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="w-full"
              >
                <ReviewCard
                  quote={reviews[current].quote}
                  author={reviews[current].author}
                  rating={reviews[current].rating}
                  source={reviews[current].source}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-0 mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); setPaused(true); }}
                aria-label={`Avis ${i + 1}`}
                className="p-3 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm min-h-[44px] min-w-[44px]"
              >
                <span
                  className={`block rounded-full transition-all duration-300 h-2 ${
                    i === current ? "bg-brand-gold w-5" : "bg-brand-charcoal hover:bg-brand-cream/40 w-2"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
