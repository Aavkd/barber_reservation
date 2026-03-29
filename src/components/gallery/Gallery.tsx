"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  {
    src: "/images/salon/hero-chair.webp",
    alt: "Intérieur du BarberShop de Nanterre — fauteuil de barbier noir et rose gold",
  },
  {
    src: "/images/salon/salon-interior-client.webp",
    alt: "Client en fauteuil au BarberShop Nanterre — salon moderne et chaleureux",
  },
  {
    src: "/images/gallery/cut-pompadour-fade-brown.webp",
    alt: "Coupe pompadour avec dégradé sur cheveux châtains — BarberShop Nanterre",
  },
  {
    src: "/images/gallery/cut-low-fade-beard.webp",
    alt: "Low fade avec top texturé et barbe — réalisation BarberShop Nanterre",
  },
  {
    src: "/images/gallery/cut-slickback-dark.webp",
    alt: "Slick back pompadour avec dégradé — coupe homme BarberShop Nanterre",
  },
  {
    src: "/images/gallery/cut-taper-side.webp",
    alt: "Coupe taper vue de profil — salon coiffure homme Nanterre",
  },
  {
    src: "/images/gallery/cut-curly-fade.webp",
    alt: "Coupe cheveux bouclés avec fade nuque — BarberShop Nanterre",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const cardVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.03, transition: { duration: 0.3 } },
};

const overlayVariants = {
  rest: { backgroundColor: "rgba(0,0,0,0)" },
  hover: { backgroundColor: "rgba(0,0,0,0.5)", transition: { duration: 0.3 } },
};

const iconVariants = {
  rest: { opacity: 0, scale: 0.8 },
  hover: { opacity: 1, scale: 1, transition: { duration: 0.2 } },
};

const lightboxVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.25, ease: "easeOut" as const } },
  exit: { opacity: 0, scale: 0.92, transition: { duration: 0.2 } },
};

const SWIPE_THRESHOLD = 50;

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setLightboxIndex(null), []);

  const prev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  const next = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % galleryImages.length
    );
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX.current === null) return;
      const delta = touchStartX.current - e.changedTouches[0].clientX;
      if (delta > SWIPE_THRESHOLD) next();
      else if (delta < -SWIPE_THRESHOLD) prev();
      touchStartX.current = null;
    },
    [next, prev]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, prev, next]);

  return (
    <>
      <section className="py-16 lg:py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.src}
                variants={itemVariants}
                className="relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                <motion.div
                  className="w-full h-full"
                  variants={cardVariants}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <motion.div
                    variants={overlayVariants}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <motion.div variants={iconVariants} className="text-brand-cream">
                      <ZoomIn size={36} strokeWidth={1.5} />
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
              onClick={close}
              aria-label="Fermer la galerie"
            />

            <motion.div
              key={lightboxIndex}
              variants={lightboxVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-10 w-full max-w-4xl mx-4 aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/3]"
            >
              <Image
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 80vw"
                priority
              />
            </motion.div>

            <button
              className="absolute top-4 right-4 z-20 p-2 text-brand-cream hover:text-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={close}
              aria-label="Fermer"
            >
              <X size={28} />
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 text-brand-cream hover:text-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={prev}
              aria-label="Image précédente"
            >
              <ChevronLeft size={36} />
            </button>

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 text-brand-cream hover:text-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={next}
              aria-label="Image suivante"
            >
              <ChevronRight size={36} />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 font-inter text-sm text-brand-cream/70">
              {lightboxIndex + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
