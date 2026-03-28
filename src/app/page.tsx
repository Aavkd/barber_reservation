import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { GalleryTeaser } from "@/components/sections/GalleryTeaser";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BookingCTA } from "@/components/sections/BookingCTA";

export const metadata: Metadata = {
  title: "BarberShop Nanterre — Coupe & Barbe dès 15€ | 92000",
  description:
    "Barbershop à Nanterre (92000). Coupe homme, taille de barbe et soin du visage dès 15€. Ouvert mar–dim 10h–20h. Réservez en ligne !",
  openGraph: {
    title: "BarberShop Nanterre — Le meilleur barbershop de la ville",
    description:
      "Coupes tendances, barbe parfaite, soins du visage. Dès 15€. Ahmed vous accueille du mardi au dimanche à Nanterre.",
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <WhyUsSection />
      <GalleryTeaser />
      <TestimonialsSection />
      <BookingCTA />
    </>
  );
}
