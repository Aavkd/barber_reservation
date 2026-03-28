"use client";

import { motion } from "framer-motion";
import { Scissors, Crown, Droplets } from "lucide-react";
import { ServiceCard } from "@/components/ui/ServiceCard";

const RazorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <path d="M4 4 L20 20" />
    <path d="M20 4 L16 8 L8 16 L4 20" />
    <rect x="14" y="2" width="8" height="4" rx="1" />
  </svg>
);

const FadeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <line x1="3" y1="6" x2="21" y2="6" strokeOpacity="1" />
    <line x1="3" y1="10" x2="21" y2="10" strokeOpacity="0.75" />
    <line x1="3" y1="14" x2="21" y2="14" strokeOpacity="0.5" />
    <line x1="3" y1="18" x2="21" y2="18" strokeOpacity="0.25" />
  </svg>
);

const ScissorsBeardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <path d="M6 9C6 9 8 7 12 7s6 2 6 2" />
    <circle cx="5" cy="11" r="2" />
    <circle cx="19" cy="11" r="2" />
    <path d="M5 13 L5 18 Q5 20 7 20 L17 20 Q19 20 19 18 L19 13" />
    <path d="M9 20 L9 22 M15 20 L15 22" />
  </svg>
);

const services = [
  {
    icon: Scissors,
    title: "Coupe Homme",
    description: "Coupe précise adaptée à votre morphologie et votre style de vie.",
    price: "à partir de 10€",
  },
  {
    icon: () => <RazorIcon />,
    title: "Taille de Barbe",
    description: "Taille et sculpture de barbe, contours nets tracés au rasoir.",
    price: "à partir de 8€",
  },
  {
    icon: () => <ScissorsBeardIcon />,
    title: "Coupe + Barbe",
    description: "La formule classique : coupe + taille de barbe soignée.",
    price: "à partir de 15€",
  },
  {
    icon: Crown,
    title: "Coupe + Barbe + Soin",
    description: "Le tout-en-un : coupe + barbe + soin du visage hydratant.",
    price: "15€",
  },
  {
    icon: () => <FadeIcon />,
    title: "Dégradé / Fade",
    description: "Dégradé américain — low fade, mid fade ou high fade selon votre style.",
    price: "à partir de 12€",
  },
  {
    icon: Droplets,
    title: "Soin du Visage",
    description: "Nettoyage et hydratation du visage en complément d'une coupe.",
    price: "à partir de 5€",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const priceVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, delay: 0.15 } },
};

export function ServicesGrid() {
  return (
    <section className="py-16 lg:py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={cardVariants}>
              <motion.div variants={priceVariants}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  price={service.price}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="mt-10 text-center font-inter text-sm text-brand-charcoal"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          * Tarifs indicatifs. Contactez-nous pour un devis personnalisé.
        </motion.p>
      </div>
    </section>
  );
}
