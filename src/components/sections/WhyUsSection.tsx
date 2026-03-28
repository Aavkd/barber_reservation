"use client";

import { motion } from "framer-motion";
import { Star, Tag, Home, Clock } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const blocks = [
  {
    icon: Star,
    title: "Expertise professionnelle",
    description:
      "Ahmed est un barbier expérimenté, passionné par son métier, reconnu pour des finitions nettes et des résultats qui parlent d'eux-mêmes.",
  },
  {
    icon: Tag,
    title: "Tarifs imbattables",
    description:
      "Coupe + barbe + soin du visage pour seulement 15€. Une qualité premium sans exploser le budget.",
  },
  {
    icon: Home,
    title: "Ambiance unique",
    description:
      "Un salon moderne et chaleureux où vous serez reçus comme à la maison. Détente garantie.",
  },
  {
    icon: Clock,
    title: "Ouvert 7j/7*",
    description:
      "Du mardi au dimanche, de 10h à 20h. Venez quand ça vous arrange. (*Fermé le lundi)",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function WhyUsSection() {
  return (
    <section className="py-20 lg:py-28" style={{ backgroundColor: "#2A1F14" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <SectionHeader title="L'excellence à votre portée" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {blocks.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={itemVariants}
              className="flex flex-col items-center text-center gap-4"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-sm bg-brand-black/50 text-brand-gold border border-brand-gold/20">
                <Icon size={26} strokeWidth={1.5} />
              </div>
              <h3 className="font-montserrat font-semibold text-brand-cream text-base leading-snug">
                {title}
              </h3>
              <p className="font-inter text-brand-cream/60 text-sm leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
