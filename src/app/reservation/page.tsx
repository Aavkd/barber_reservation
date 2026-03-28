import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Réserver un RDV — BarberShop Nanterre | En ligne 24h/24",
  description:
    "Prenez rendez-vous en ligne au BarberShop de Nanterre. Disponible mar–dim 10h–20h. Réservation rapide et gratuite.",
  openGraph: {
    title: "Réserver un RDV — BarberShop Nanterre | En ligne 24h/24",
    description:
      "Prenez rendez-vous en ligne au BarberShop de Nanterre. Disponible mar–dim 10h–20h. Réservation rapide et gratuite.",
    url: "/reservation",
  },
  alternates: {
    canonical: "/reservation",
  },
};

export default function ReservationPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Réservez votre créneau"
            subtitle="Rapide, simple et sans attente. Choisissez votre service, votre date et vos coordonnées."
          />
        </div>
      </section>

      <section className="py-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto border border-brand-border rounded-sm p-6 sm:p-10">
            <BookingForm />
          </div>

          <p className="mt-8 text-center font-inter text-sm text-brand-charcoal">
            Vous préférez appeler ?{" "}
            <a
              href="tel:[TODO]"
              className="text-brand-gold hover:text-brand-gold/80 transition-colors font-medium"
            >
              Contactez-nous directement au [TODO]
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
