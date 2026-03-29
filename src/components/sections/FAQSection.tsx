"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const faqs = [
  {
    question: "Dois-je prendre rendez-vous ou puis-je venir directement ?",
    answer:
      "Vous pouvez venir directement, mais nous recommandons de réserver en ligne pour éviter l'attente.",
  },
  {
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Nous acceptons les espèces et les paiements par carte bancaire.",
  },
  {
    question: "Combien de temps dure une coupe ?",
    answer:
      "Comptez environ 20 à 30 minutes pour une coupe simple, 45 minutes pour la formule complète.",
  },
  {
    question: "Proposez-vous des soins pour cheveux bouclés ou frisés ?",
    answer:
      "Oui ! Ahmed est habitué à tous les types de cheveux, y compris les cheveux bouclés, crépus et frisés.",
  },
  {
    question: "Êtes-vous ouvert les jours fériés ?",
    answer:
      "Nos horaires peuvent varier les jours fériés. Appelez-nous au [TODO] pour vérifier.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="bg-brand-black py-16 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Questions fréquentes"
          subtitle="Tout ce que vous devez savoir avant votre visite."
        />

        <div
          className="mt-12 max-w-3xl mx-auto divide-y divide-brand-border"
          role="list"
        >
          {faqs.map(({ question, answer }, i) => (
            <div key={i} role="listitem">
              <button
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-inset"
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                <span className="font-montserrat font-semibold text-brand-cream text-sm md:text-base group-hover:text-brand-gold transition-colors duration-200">
                  {question}
                </span>
                <span className="shrink-0 text-brand-gold" aria-hidden="true">
                  {openIndex === i ? (
                    <Minus size={18} />
                  ) : (
                    <Plus size={18} />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 font-inter text-brand-cream/70 text-sm leading-relaxed">
                      {answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
