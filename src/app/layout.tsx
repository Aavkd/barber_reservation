import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { MobileBookingBar } from "@/components/layout/MobileBookingBar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  title: "BarberShop Nanterre — Coupe & Barbe dès 15€ | 92000",
  description:
    "Barbershop à Nanterre (92000). Coupe homme, taille de barbe et soin du visage dès 15€. Ouvert mar–dim 10h–20h. Réservez en ligne !",
  openGraph: {
    title: "BarberShop Nanterre — Le meilleur barbershop de la ville",
    description:
      "Coupes tendances, barbe parfaite, soins du visage. Dès 15€. Ahmed vous accueille du mardi au dimanche à Nanterre.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://[domain]",
    siteName: "BarberShop Nanterre",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
    type: "website",
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "BarberShop",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://[domain]",
  image: "/images/salon/hero-chair.webp",
  description:
    "Barbershop à Nanterre — coupes homme, taille de barbe et soins du visage dès 15€.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1 Rue Paul Vaillant Couturier",
    postalCode: "92000",
    addressLocality: "Nanterre",
    addressCountry: "FR",
  },
  telephone: "[TODO]",
  email: "[TODO]",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "20:00",
    },
  ],
  priceRange: "€",
  currenciesAccepted: "EUR",
  paymentAccepted: "Cash, CB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@600;700&family=Inter:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBookingBar />
          <WhatsAppButton />
          <CookieBanner />
        </body>
    </html>
  );
}
