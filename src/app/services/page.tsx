import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { FAQSection } from "@/components/sections/FAQSection";
import { buttonVariants } from "@/lib/button-variants";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Services & Tarifs — BarberShop Nanterre | Coupe dès 10€",
  description:
    "Découvrez tous nos services : coupe homme, dégradé/fade, taille de barbe, soins du visage. Tarifs accessibles dès 10€. Barbershop Nanterre, 92000.",
  openGraph: {
    title: "Services & Tarifs — BarberShop Nanterre | Coupe dès 10€",
    description:
      "Découvrez tous nos services : coupe homme, dégradé/fade, taille de barbe, soins du visage. Tarifs accessibles dès 10€. Barbershop Nanterre, 92000.",
    url: "/services",
  },
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm font-inter text-brand-charcoal mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              Accueil
            </Link>
            <ChevronRight size={14} className="text-brand-border" />
            <span className="text-brand-cream">Services</span>
          </nav>

          <SectionHeader
            title="Nos Services & Tarifs"
            subtitle="Des prestations de qualité à des prix accessibles. Venez comme vous êtes, repartez comme vous voulez."
          />
        </div>
      </section>

      <ServicesGrid />

      <FAQSection />

      <section className="py-16 lg:py-20" style={{ backgroundColor: "#2A1F14" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-bebas text-3xl md:text-4xl tracking-wide text-brand-cream mb-4">
            Vous ne savez pas quelle coupe choisir ?
          </h2>
          <p className="font-inter text-brand-cream/70 text-base mb-8 max-w-lg mx-auto">
            Ahmed vous conseille sur place. Réservez un créneau et venez en parler.
          </p>
          <Link
            href="/reservation"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Réserver un créneau
          </Link>
        </div>
      </section>
    </>
  );
}
