import type { Metadata } from "next";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Contact & Horaires — BarberShop, 1 Rue Paul Vaillant Couturier, Nanterre",
  description:
    "Retrouvez le BarberShop au 1 Rue Paul Vaillant Couturier, 92000 Nanterre. Ouvert du mardi au dimanche de 10h à 20h. Itinéraire et contact.",
  openGraph: {
    title: "Contact & Horaires — BarberShop, 1 Rue Paul Vaillant Couturier, Nanterre",
    description:
      "Retrouvez le BarberShop au 1 Rue Paul Vaillant Couturier, 92000 Nanterre. Ouvert du mardi au dimanche de 10h à 20h. Itinéraire et contact.",
    url: "/contact",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Nous Trouver" />
        </div>
      </section>

      <section className="py-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            <ContactInfo />
            <MapEmbed />
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-brand-border bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
