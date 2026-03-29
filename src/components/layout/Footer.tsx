"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useCookieConsent } from "@/components/layout/CookieBanner";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/galerie", label: "Galerie" },
  { href: "/reservation", label: "Réservation" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const { resetConsent } = useCookieConsent();

  return (
    <footer className="bg-brand-black border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Col 1 — Logo + tagline */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2" aria-label="BarberShop Nanterre">
              <Image
                src="/icons/logo-lion.svg"
                alt="Logo BarberShop"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="font-bebas text-2xl tracking-widest text-brand-cream">
                BarberShop
              </span>
            </Link>
            <p className="font-inter text-brand-charcoal text-sm leading-relaxed max-w-xs">
              Nanterre · <em>Le style, à votre portée.</em>
            </p>
          </div>

          {/* Col 2 — Navigation */}
          <div className="flex flex-col gap-4">
            <h3 className="font-montserrat font-semibold text-brand-cream text-sm uppercase tracking-widest">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2" role="list">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-inter text-brand-charcoal text-sm hover:text-brand-gold transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact + hours */}
          <div className="flex flex-col gap-4">
            <h3 className="font-montserrat font-semibold text-brand-cream text-sm uppercase tracking-widest">
              Infos pratiques
            </h3>
            <ul className="flex flex-col gap-3" role="list">
              <li className="flex items-start gap-2 text-brand-charcoal text-sm font-inter">
                <MapPin size={15} className="text-brand-gold mt-0.5 shrink-0" />
                <span>1 Rue Paul Vaillant Couturier, 92000 Nanterre</span>
              </li>
              <li className="flex items-center gap-2 text-brand-charcoal text-sm font-inter">
                <Phone size={15} className="text-brand-gold shrink-0" />
                <span>[TODO]</span>
              </li>
              <li className="flex items-center gap-2 text-brand-charcoal text-sm font-inter">
                <Mail size={15} className="text-brand-gold shrink-0" />
                <span>[TODO]</span>
              </li>
              <li className="flex items-start gap-2 text-brand-charcoal text-sm font-inter">
                <Clock size={15} className="text-brand-gold mt-0.5 shrink-0" />
                <span>Mar–Dim : 10:00–20:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 pt-6 border-t border-brand-gold/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-inter text-brand-charcoal text-xs">
            © 2025 BarberShop — Nanterre · Réalisé par{" "}
            <span className="text-brand-gold">Agence</span>
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={resetConsent}
              className="font-inter text-brand-charcoal text-xs hover:text-brand-gold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
              aria-label="Modifier mes préférences de cookies"
            >
              Modifier mes préférences
            </button>
            <Link
              href="/mentions-legales"
              className="font-inter text-brand-charcoal text-xs hover:text-brand-gold transition-colors duration-200 underline underline-offset-2"
            >
              Mentions légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
