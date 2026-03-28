"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buttonVariants } from "@/components/ui/Button";

const images = [
  {
    src: "/images/gallery/cut-pompadour-fade-brown.webp",
    alt: "Coupe pompadour avec dégradé sur cheveux châtains — BarberShop Nanterre",
  },
  {
    src: "/images/gallery/cut-slickback-dark.webp",
    alt: "Slick back pompadour avec dégradé — coupe homme BarberShop Nanterre",
  },
  {
    src: "/images/salon/salon-interior-client.webp",
    alt: "Client en fauteuil au BarberShop Nanterre — salon moderne et chaleureux",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function GalleryTeaser() {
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
          <SectionHeader
            title="Nos Réalisations"
            subtitle="Chaque coupe est une création. Découvrez notre travail."
          />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {images.map(({ src, alt }) => (
            <motion.div
              key={src}
              variants={itemVariants}
              className="group relative aspect-[3/4] overflow-hidden rounded-sm"
            >
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <motion.div
                className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center"
                whileHover={{ backgroundColor: "rgba(0,0,0,0.4)" }}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/galerie"
            className={buttonVariants({ variant: "ghost", className: "gap-1 text-brand-gold hover:text-brand-gold/80 font-montserrat font-semibold" })}
          >
            Voir toute la galerie
            <ChevronRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
