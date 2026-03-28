import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/gallery/Gallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buttonVariants } from "@/lib/button-variants";

export const metadata: Metadata = {
  title: "Galerie — Réalisations BarberShop Nanterre",
  description:
    "Fades, dégradés, pompadours, barbes sculptées : découvrez nos réalisations. Venez vous faire coiffer par Ahmed, barbier professionnel à Nanterre.",
  openGraph: {
    title: "Galerie — Réalisations BarberShop Nanterre",
    description:
      "Fades, dégradés, pompadours, barbes sculptées : découvrez nos réalisations. Venez vous faire coiffer par Ahmed, barbier professionnel à Nanterre.",
    url: "/galerie",
  },
  alternates: {
    canonical: "/galerie",
  },
};

export default function GaleriePage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Notre Travail"
            subtitle="Chaque passage dans le fauteuil est une transformation. Découvrez nos réalisations."
          />
        </div>
      </section>

      <Gallery />

      <section className="py-16 lg:py-20 bg-brand-black border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-bebas text-3xl md:text-4xl tracking-wide text-brand-cream mb-4">
            Vous aussi, venez vous faire coiffer par Ahmed.
          </h2>
          <Link
            href="/reservation"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Prendre rendez-vous
          </Link>
        </div>
      </section>
    </>
  );
}
