"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Scissors, Crown, ChevronRight } from "lucide-react";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buttonVariants } from "@/components/ui/Button";

const RazorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
    <path d="M4 4 L20 20" />
    <path d="M20 4 L16 8 L8 16 L4 20" />
    <rect x="14" y="2" width="8" height="4" rx="1" />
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
    description: "Sculpture et contours nets au rasoir pour une barbe impeccable.",
    price: "à partir de 8€",
  },
  {
    icon: Crown,
    title: "Coupe + Barbe + Soin",
    description: "La formule tout-en-un : coupe, taille de barbe et soin du visage.",
    price: "15€",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ServicesPreview() {
  return (
    <section className="py-20 lg:py-28 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <SectionHeader title="Nos Prestations" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={cardVariants}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
                price={service.price}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <Link
            href="/services"
            className={buttonVariants({ variant: "ghost", className: "gap-1 text-brand-gold hover:text-brand-gold/80 font-montserrat font-semibold" })}
          >
            Voir tous les tarifs
            <ChevronRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
